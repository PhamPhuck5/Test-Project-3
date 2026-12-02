import express from "express";

const router = express.Router();

let initHealthRouter = (app) => {
  /**
   * @route GET /healthz
   * @desc Kiểm tra tiến trình backend đang phục vụ HTTP cho công cụ giám sát
   * @access Public
   */
  router.get("/healthz", (req, res) => {
    return res.status(200).json({ status: "ok" });
  });

  return app.use("/", router);
};

export default initHealthRouter;
