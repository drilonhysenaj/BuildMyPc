import { apiRequest } from "./client";

export const checkBuild = (build) =>
  apiRequest("/api/builds/check", {
    method: "POST",
    body: JSON.stringify(build),
  });
  //Një funksion që dërgon pjesët e zgjedhura te backend-i, 
  //dhe kthen përgjigjen me çmimin dhe gabimet. 
  //Është i njëjti endpoint që sapo e testove në Swagger.