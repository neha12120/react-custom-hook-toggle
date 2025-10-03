import { useCallback, useState } from "react";

export const useToggle = () => {
  const [value, setValue] = useState(false);

  //stable toggle function
  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  return [value, toggle];
};
