export const isEmptyObject = (object: any) => {
  return (
    object === null ||
    object === undefined ||
    object === "" ||
    object.length === 0 ||
    Object.keys(object).length === 0
  );
};

export const getCopy = (object: any) => {
  return JSON.parse(JSON.stringify(object));
};

// create key value pair of the response
export const getkeyValPair = (res: any) => {
  return res.reduce((acc: any, item: any) => {
    acc[item.id] = item.name;
    return acc;
  }, {});
};
