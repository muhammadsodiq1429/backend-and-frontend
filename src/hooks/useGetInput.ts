import { useState, type ChangeEvent } from "react";

export const useGetInput = <T>(initialState: T) => {
  const [formData, setFormData] = useState<T>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  return { formData, setFormData, handleChange };
};
