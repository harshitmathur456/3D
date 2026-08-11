"use client";

import dynamic from "next/dynamic";

import GraphViewer from "../GraphViewer/GraphViewer";
import FlowchartViewer from "../FlowchartViewer/FlowchartViewer";
import ThreeDViewer from "../ThreeDViewer/ThreeDViewer";
import TimelineViewer from "../TimelineViewer/TimelineViewer";

const MapViewer = dynamic(
  () => import("../MapViewer/MapViewer"),
  {
    ssr: false,
  }
);

const registry = {

  Flowchart: FlowchartViewer,

  "3D": ThreeDViewer,

  Timeline: TimelineViewer,

  Map: MapViewer,

  Graph: GraphViewer,

};

export default registry;