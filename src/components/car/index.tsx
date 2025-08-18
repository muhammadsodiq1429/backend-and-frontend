import { memo, useState, type FormEvent } from "react";
import { useCar } from "../../api/hooks/use-car";
import type { ICar, ICarResponse } from "../../types";
import { useGetInput } from "../../hooks/useGetInput";
import { Toaster, toast } from "sonner";

const initialState: ICar = {
  name: "",
  price: "",
  brand: "",
  color: "#000000",
  releaseDate: "",
  power: "",
};

const Car = () => {
  const inputClassName = "py-1 px-2 rounded-sm border";
  const { getCars, deleteOneCarById, addOneCar, updateOneCarById } = useCar();
  const { data } = getCars();
  const [updatingCar, setUpdatingCar] = useState<null | ICarResponse>(null);
  const { formData, setFormData, handleChange } =
    useGetInput<ICar>(initialState);

  const handleDelete = (id: number) => {
    deleteOneCarById.mutate(id, {
      onSuccess: () => toast.success("Car deleted successfully"),
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    formData.price = Number(formData.price);
    formData.power = Number(formData.power);
    e.preventDefault();
    if (updatingCar) {
      updateOneCarById.mutate(
        { id: updatingCar.id, data: formData },
        {
          onSuccess: () => {
            toast.success("Car updated successfully");
            return setFormData(initialState);
          },
        }
      );
    } else {
      addOneCar.mutate(formData, {
        onSuccess: () => {
          toast("Car created successfully");
          return setFormData(initialState);
        },
      });
    }
  };

  const handleUpdate = (car: ICarResponse) => {
    setFormData(car);
    setUpdatingCar(car);
  };

  return (
    <div className="Car container mx-auto">
      <div className="w-[400px] justify-self-center  my-10">
        <h2 className="border-none mb-2 text-2xl font-medium">Car</h2>
        <form className="flex flex-col gap-4" action="" onSubmit={handleSubmit}>
          <input
            className={inputClassName}
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="name..."
            id=""
          />
          <input
            className={inputClassName}
            required
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="price..."
            id=""
          />
          <input
            className={inputClassName}
            required
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="brand..."
            id=""
          />
          <input
            className={inputClassName}
            required
            type="color"
            name="color"
            value={formData.color}
            onChange={handleChange}
            placeholder="color..."
            id=""
          />
          <input
            className={inputClassName}
            required
            type="date"
            name="releaseDate"
            value={formData.releaseDate.slice(0, 10)}
            onChange={handleChange}
            placeholder="releaseDate..."
            id=""
          />
          <input
            className={inputClassName}
            required
            type="number"
            name="power"
            value={formData.power}
            onChange={handleChange}
            placeholder="power..."
            id=""
          />
          <div
            className={`grid gap-3 ${
              formData == initialState ? "grid-cols-1" : "grid-cols-2"
            }`}
          >
            <button
              className={`${inputClassName} ${
                formData == initialState ? "hidden" : "inline"
              } cursor-pointer`}
              onClick={() => {
                setFormData(initialState);
                setUpdatingCar(null);
              }}
              type="reset"
            >
              Cancel
            </button>
            <button
              className={`bg-black text-white rounded py-1 px-2 c cursor-pointer`}
            >
              {updatingCar ? "Save" : "Add"}
            </button>
          </div>
        </form>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {data?.map((item: ICarResponse) => (
          <div
            key={item.id}
            className="border rounded-lg shadow-md p-4 mb-4 bg-white hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {item.name}
            </h3>
            <p className="text-gray-600">Brand: {item.brand}</p>
            <p className="text-gray-600">Color: {item.color}</p>
            <p className="text-gray-600">
              Release Date: {new Date(item.releaseDate).toDateString()}
            </p>
            <p className="text-gray-600">Power: {item.power} HP</p>
            <strong className="text-lg text-green-600 mt-2 block">
              ${item.price}
            </strong>
            <div className="flex gap-4">
              <button
                className="cursor-pointer text-red-500"
                onClick={() => handleDelete(item.id)}
              >
                delete
              </button>
              <button
                className="cursor-pointer text-blue-500"
                onClick={() => handleUpdate(item)}
              >
                update
              </button>
            </div>
          </div>
        ))}
      </div>
      <Toaster position="top-right" richColors closeButton={true} />
    </div>
  );
};

export default memo(Car);
"corrected"