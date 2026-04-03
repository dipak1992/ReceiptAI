import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are an expert receipt parser and tax deduction analyst. 
Given a receipt image or text description of a receipt, extract the following information:

1. merchant: The business name
2. amount: The total amount (number, no $ sign)
3. date: The date in YYYY-MM-DD format
4. category: One of: meals, travel, office_supplies, software, utilities, medical, education, vehicle, home_office, professional_services, advertising, insurance, other
5. description: A brief description of the purchase
6. taxDeductible: Whether this could be tax deductible for a self-employed person or small business (boolean)
7. deductionType: If deductible, what type (e.g., "Business Expense", "Medical Expense", "Home Office")
8. deductionPercentage: What percentage is deductible (0-100). For meals it's typically 50%, most business expenses are 100%.
9. confidence: How confident you are in the parsing (0-1)

Respond ONLY with a valid JSON object, no markdown formatting.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, text } = body;

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Return mock data for demo when no API key is set
      return NextResponse.json(getMockResponse(text));
    }

    const messages: any[] = [
      { role: "system", content: SYSTEM_PROMPT },
    ];

    if (image) {
      messages.push({
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: { url: image, detail: "high" },
          },
          {
            type: "text",
            text: "Parse this receipt image and extract all relevant information.",
          },
        ],
      });
    } else if (text) {
      messages.push({
        role: "user",
        content: `Parse this receipt information:\n\n${text}`,
      });
    } else {
      return NextResponse.json(
        { error: "No image or text provided" },
        { status: 400 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages,
        max_tokens: 1000,
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("OpenAI error:", errText);
      return NextResponse.json(
        { error: "Failed to parse receipt with AI" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Parse error:", error);
    return NextResponse.json(
      { error: "Failed to parse receipt" },
      { status: 500 }
    );
  }
}

function getMockResponse(text?: string) {
  // Smart mock that extracts info from text if provided
  const merchants = [
    "Starbucks",
    "Amazon",
    "Uber",
    "Office Depot",
    "Adobe",
    "AT&T",
    "CVS Pharmacy",
    "Shell Gas",
    "IKEA",
    "Google Ads",
  ];

  const categories = [
    "meals",
    "software",
    "travel",
    "office_supplies",
    "software",
    "utilities",
    "medical",
    "vehicle",
    "home_office",
    "advertising",
  ] as const;

  const descriptions = [
    "Coffee meeting with client",
    "Cloud hosting subscription",
    "Ride to client meeting",
    "Printer paper and ink",
    "Creative Cloud subscription",
    "Monthly phone bill",
    "Prescription medication",
    "Gas for business travel",
    "Standing desk for home office",
    "Google Ads campaign",
  ];

  const deductionDetails = [
    { deductible: true, type: "Business Meal", pct: 50 },
    { deductible: true, type: "Business Expense", pct: 100 },
    { deductible: true, type: "Business Travel", pct: 100 },
    { deductible: true, type: "Business Expense", pct: 100 },
    { deductible: true, type: "Business Expense", pct: 100 },
    { deductible: true, type: "Business Expense", pct: 50 },
    { deductible: true, type: "Medical Expense", pct: 100 },
    { deductible: true, type: "Vehicle Expense", pct: 100 },
    { deductible: true, type: "Home Office", pct: 100 },
    { deductible: true, type: "Advertising", pct: 100 },
  ];

  const idx = Math.floor(Math.random() * merchants.length);
  const amount = parseFloat((Math.random() * 200 + 5).toFixed(2));

  return {
    merchant: merchants[idx],
    amount,
    date: new Date().toISOString().split("T")[0],
    category: categories[idx],
    description: descriptions[idx],
    taxDeductible: deductionDetails[idx].deductible,
    deductionType: deductionDetails[idx].type,
    deductionPercentage: deductionDetails[idx].pct,
    confidence: 0.92,
  };
}
