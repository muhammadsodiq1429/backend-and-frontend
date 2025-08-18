/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "..";
import type { ICar } from "../../types";

export const carKey = "car-key";

export const useCar = () => {
  const client = useQueryClient();

  const getCars = () =>
    useQuery({
      queryKey: [carKey],
      queryFn: () => api.get("car").then((res) => res.data),
    });

  const getOneCarById = (id: number) =>
    useQuery({
      queryKey: [carKey],
      queryFn: () => api.get(`car/${id}`).then((res) => res.data),
    });

  const addOneCar = useMutation({
    mutationFn: (car: ICar) => api.post(`car`, car),
    onSuccess: () => client.invalidateQueries({ queryKey: [carKey] }),
  });

  const deleteOneCarById = useMutation({
    mutationFn: (id: number) => api.delete(`car/${id}`),
    onSuccess: () => client.invalidateQueries({ queryKey: [carKey] }),
  });

  const updateOneCarById = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => {
      delete data.id;
      delete data.created_at;
      delete data.updated_at;

      return api.patch(`car/${id}`, data).then((res) => res.data);
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [carKey] }),
  });

  return {
    getOneCarById,
    getCars,
    deleteOneCarById,
    addOneCar,
    updateOneCarById,
  };
};
