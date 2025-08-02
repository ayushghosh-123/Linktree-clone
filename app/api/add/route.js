import clientPromise from "@/lib/mogodb"

export async function POST(request) {
  const body = await request.json();
  const client = await clientPromise;
  const db = client.db("bitree");

  const linksCollection = db.collection("links");
  const reportsCollection = db.collection("reports"); // for flagged handles

  // Check if handle already exists
  const existing = await linksCollection.findOne({ handle: body.handle });

  if (existing) {
    // Log/report the usage of duplicate handle
    await reportsCollection.insertOne({
      reportedHandle: body.handle,
      reportedAt: new Date(),
      attemptedPayload: body,
    });

    return Response.json({
      success: false,
      error: true,
      message: "This Bitree handle already exists. It has been reported for duplicate usage.",
      result: null,
    });
  }

  // Save the new bitree if handle is unique
  const result = await linksCollection.insertOne(body);

  return Response.json({
    success: true,
    message: "Your Bitree has been generated. Enjoy!",
    result: result,
    error: false,
  });
}
