const MODEL_LIBRARY = {
    cube: {
      type: "primitive",
      model: "Cube",
    },
  
    sphere: {
      type: "primitive",
      model: "Sphere",
    },
  
    cone: {
      type: "primitive",
      model: "Cone",
    },
  
    cylinder: {
      type: "primitive",
      model: "Cylinder",
    },
  
    pyramid: {
      type: "primitive",
      model: "Pyramid",
    },
  
    torus: {
      type: "primitive",
      model: "Torus",
    },
  };
  
  export function resolveAsset(model = "") {
  
    const key = model.toLowerCase().trim();
  
    if (MODEL_LIBRARY[key]) {
  
      return MODEL_LIBRARY[key];
  
    }
  
    return {
      type: "search",
      model,
    };
  
  }