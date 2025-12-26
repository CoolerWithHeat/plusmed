import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AcceptedFileCard } from "@/components/ui/file-upload/accepted-file-card";
import {
	Dropzone,
	DropzoneContent,
	DropzoneEmptyState,
} from "@/components/ui/file-upload/drop-zone";
import CalendarShowcases, { DatePickerShowcases } from "./date-selection-view";
import InputShowcases, { TextareaShowcases } from "./inputs-view";
import NumberInputShowcases from "./number-inputs-view";
import InputOTPShowcases from "./otp-views";
import { schema, type schemaType } from "./schema";
import { SwitchShowcases } from "./user-toggle-between-elements";

const FormPart = () => {
	const form = useForm<schemaType>({
		resolver: zodResolver(schema),
		defaultValues: {
			email: "hello@example.com",
		},
		mode: "onBlur",
	});

	const [files, setFiles] = useState<File[] | undefined>();

	const onSubmit = (data: schemaType) => {
		console.log(data);
	};

	const handleDrop = (files: File[]) => {
		console.log(files);
		setFiles(files);
	};

	const onRemove = () => {
		setFiles(undefined);
	};

	return (
		<div className="w-full pb-24">
			<h1 className="text-2xl font-bold text-center mb-8 md:mb-12">
				Form Components
			</h1>
			<div className="w-full px-4 md:px-8 lg:px-10 py-8 md:py-12 lg:py-14 flex flex-col gap-8 md:gap-10 ">
				<Section title="Input">
					<InputShowcases form={form} onSubmit={onSubmit} />
				</Section>

				<Section title="Input OTP">
					<InputOTPShowcases />
				</Section>

				<Section title="Text Area">
					<TextareaShowcases />
				</Section>

				<Section title="Switch">
					<SwitchShowcases />
				</Section>
				<Section title="Drop Zone">
					<Dropzone
						accept={{ "image/*": [] }}
						maxFiles={10}
						maxSize={1024 * 1024 * 10}
						minSize={1024}
						onDrop={handleDrop}
						onError={console.error}
						files={files}
					>
						<DropzoneEmptyState />
						<DropzoneContent />
					</Dropzone>
					<div className="grid grid-cols-3 md:grid-cols-6 xl:grid-cols-12 mt-2">
						{files?.map((file) => (
							<AcceptedFileCard onRemove={onRemove} key={file.name} file={files[0]} />
						))}
					</div>
				</Section>
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
					<Section title="Number Input">
						<NumberInputShowcases />
					</Section>

					<Section title="Calendar">
						<CalendarShowcases />
					</Section>

					<div className="flex flex-col space-y-3">
						<Section title="Date Picker">
							<DatePickerShowcases />
						</Section>
					</div>
				</div>
			</div>
		</div>
	);
};

export default FormPart;

interface SectionProps {
	title: string;
	children: React.ReactNode;
}

const Section = ({ title, children }: SectionProps) => (
	<div>
		<h2 className="text-2xl md:text-3xl lg:text-xl font-bold text-center mb-6 md:mb-8">
			{title}
		</h2>
		{children}
	</div>
);
