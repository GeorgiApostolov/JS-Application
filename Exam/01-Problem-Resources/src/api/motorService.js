import { get, post, put, del } from "./requester.js";
import { baseMotorcyclesUrl } from "../constants.js";

async function getAllMotors() {
  return await get(`${baseMotorcyclesUrl}?sortBy=_createdOn%20desc`);
}
async function getById(motorId) {
  return await get(`${baseMotorcyclesUrl}/${motorId}`);
}
async function create(motorData) {
  return await post(baseMotorcyclesUrl, motorData);
}

async function getByTitle(motorTitle) {
  return await get(
    `${baseMotorcyclesUrl}?where=model%20LIKE%20%22${motorTitle}%22`
  );
}

async function update(motorId, motorData) {
  return await put(`${baseMotorcyclesUrl}/${motorId}`, motorData);
}
async function deleteById(motorId) {
  await del(`${baseMotorcyclesUrl}/${motorId}`);
}

const motorService = {
  getAllMotors,
  getById,
  getByTitle,
  create,
  update,
  deleteById,
};
export default motorService;
