export async function getCoordinates(location) {
    try {
  
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`
      );
  
      const data = await response.json();
  
      if (!data.length) {
        return null;
      }
  
      return {
        lat: Number(data[0].lat),
        lng: Number(data[0].lon),
      };
  
    } catch (error) {
  
      console.error("Location Error:", error);
  
      return null;
  
    }
  }