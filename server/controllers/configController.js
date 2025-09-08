import Config from "../models/Config.js";

export async function getConfig(req, res) {
  const cfg = await Config.findOne();
  res.json(cfg);
}

export async function updateConfig(req, res) {
  let cfg = await Config.findOne();
  if (!cfg) cfg = new Config();
  Object.assign(cfg, req.body);
  await cfg.save();
  res.json(cfg);
}
