export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const data = req.body;

    console.log("Webhook received:", data);

    return res.status(200).json({
      success: true,
      message: "Webhook received successfully"
    });

  } catch (error) {
    console.error("Webhook error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}
