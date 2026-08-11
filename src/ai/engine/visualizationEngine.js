export function chooseViewer(reply) {

    switch (reply.visualization) {

        case "Flowchart":
            return "FLOWCHART";

        case "3D":
            return "THREED";

        case "Timeline":
            return "TIMELINE";

        case "Map":
            return "MAP";

        case "Graph":
            return "GRAPH";

        default:
            return "TEXT";
    }

}