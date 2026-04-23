export default function handler(req, res) {
    const { phone } = req.query;

    // Validate phone
    if (!phone || !/^\d{10}$/.test(phone)) {
        return res.status(400).json({
            status: "error",
            message: "Invalid phone number"
        });
    }

    // Dummy data (you can replace with real DB or API)
    const response = {
        status: "success",
        phone: phone,
        name: "Demo User",
        operator: "Jio",
        circle: "Jharkhand",
        country: "India"
    };

    res.status(200).json(response);
}