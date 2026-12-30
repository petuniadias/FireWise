const DRAG_TYPE = "text/plain";

export function startItemDrag(e, itemId) {
  e.dataTransfer.setData(DRAG_TYPE, String(itemId));
}

export function allowDrop(e) {
  e.preventDefault();
}

export function getDroppedItemId(e) {
  e.preventDefault();
  return e.dataTransfer.getData(DRAG_TYPE) || null;
}