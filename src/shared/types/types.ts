import { z } from "zod";

export interface FormData {
  phone: string;
  name: string;
  firstName: string;
  gender: string;
}


export interface AddressData{
  address:string,
  workplace:string
}

export type QueryType = {
  slug: string,
  name: string,
  url: string
}

export const FormInputSchema = z.object({
  name: z.string().min(1, "Введите имя"),
  firstName: z.string().min(1, "Введите Фамилию"),
  phone: z
    .string()
    .min(7, "Номер телефона должен содержать от 7 до 10 символов")
    .max(10, "Номер телефона должен содержать от 7 до 10 символов")
    .regex(/^\d+$/, "Номер телефона должен содержать только цифры"),
  gender: z.string().min(1, "Выберите пол"),
  
});

export const AddressShema = z.object({
     address: z.string().min(1,"Укажите адрес") ,
     workplace: z.string().min(1,"Выберите место работы ")
})

export type FormInputTypes = z.infer<typeof FormInputSchema>;
export type FormAddressTypes = z.infer<typeof AddressShema>;

