/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import Textinput from "../../ui/Textinput";
import Textarea from "../../ui/Textarea";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().required("Email is required"),
  phone: yup.string().required("Phone is required"),
  message: yup.string().required("Message is required"),
});

const DiscussFrom = ({ onSubmit }) => {
  const {user} = useSelector(state => state.auth)


  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    reset,
  } = useForm({ resolver: yupResolver(schema), mode: "onSubmit" });

  const submit = async (data) => {
    const isSubmitted = await onSubmit(data);
    if (isSubmitted) {
      reset();
    }
  };

  useEffect(() => {
    if (user !==null) {
        const data = {name : `${user?.first_name} ${user?.last_name}`, email : user?.email}
        reset(data)
    }
  },[user, reset]);


  return (
    <>
      <form onSubmit={handleSubmit(submit)} className="bg-black-50 rounded-md ">
        <div className="flex flex-col gap-4 px-4 py-4 sm:py-6 ">
          <Textinput
            label="Name"
            type="text"
            classLabel="font-semibold mb-1 text-sm"
            placeholder="Enter Your Name"
            name={"name"}
            onChange={(e) => setValue("name", e.target.value)}
            register={register}
            error={errors.name}
          />
          <Textinput
            label="Email"
            type="email"
            classLabel="font-semibold mb-1 text-sm"
            placeholder="Enter Your Email"
            name={"email"}
            onChange={(e) => setValue("email", e.target.value)}
            register={register}
            error={errors.email}
          />
          <Textinput
            label="Phone"
            type="number"
            classLabel="font-semibold mb-1 text-sm"
            placeholder="Enter Your Phone"
            name={"phone"}
            onChange={(e) => setValue("phone", e.target.value)}
            register={register}
            error={errors.phone}
          />
          <Textarea
            label="Message"
            classLabel="font-semibold mb-1 text-sm"
            placeholder="Enter Your Message"
            name={"message"}
            onChange={(e) => setValue("message", e.target.value)}
            register={register}
            error={errors.message}
          />
        </div>
        <button
          type="submit"
          className="w-[80%] mx-auto text-sm xs:text-lg py-2 bg-main text-white rounded-md flex items-center gap-1 justify-center item"
        >
          <Icon className="w-4 xs:w-6 h-4 xs:h-6" icon="ic:round-email" />
          Send
        </button>
      </form>
    </>
  );
};

export default DiscussFrom;
