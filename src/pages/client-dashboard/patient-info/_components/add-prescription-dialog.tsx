import { Button, Dialog, DialogContent, DialogTrigger } from "@/components"
import { Form } from "react-hook-form"

export const AddPrescriptionDialog = () => {
    // const prescriptionForm = useForm<>()

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button onClick={() => { }}>Retsept qo'shish</Button>
            </DialogTrigger>
            <DialogContent>
                <Form>

                </Form>
            </DialogContent>
        </Dialog>
    )
}