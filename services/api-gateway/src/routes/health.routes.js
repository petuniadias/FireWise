app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    service: "api-gateway",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    requestId: req.requestId,
  });
});