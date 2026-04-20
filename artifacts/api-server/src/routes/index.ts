import { Router, type IRouter } from "express";
import healthRouter from "./health";
import eventsRouter from "./events";
import verseRouter from "./verse";

const router: IRouter = Router();

router.use(healthRouter);
router.use(eventsRouter);
router.use(verseRouter);

export default router;
