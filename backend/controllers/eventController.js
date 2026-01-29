const { Event } = require("../model/event");

// CREATE EVENT + GENERATE QR
exports.createEvent = async(req, res)=>{
    try {
    const event = await Event.create(req.body);
    res.json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// SCAN EVENT
exports.scanEvent = async (req, res) => {
  try {
    console.log("SCAN API HIT:", req.params.id);
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Invalid QR Code"
      });
    }

    if (event.scannedCount >= event.maxMembers) {
      return res.json({
        success: false,
        message: "This coupon is available only for 5 members",
        remaining: 0
      });
    }

    // ✅ Increment safely
    event.scannedCount += 1;
    await event.save();

    return res.json({
      success: true,
      message: "Scan successful",
      remaining: event.maxMembers - event.scannedCount
    });

  } catch (error) {
    console.error("SCAN ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error while scanning"
    });
  }
}