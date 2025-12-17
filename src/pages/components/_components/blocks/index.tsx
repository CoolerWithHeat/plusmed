import { lazy, Suspense } from "react";
import { TasksProvider } from "./tasks";
import { tasks } from "./tasks/tasks-table/data/tasks";
import { FullScreenLoader } from "@/components/loader";

const TasksTable = lazy(() => import("./tasks/tasks-table"));

export default function UIBlocks() {
	return (
		<div className="m-4">
			<TasksProvider>
				<Suspense fallback={<FullScreenLoader />}>
					<TasksTable data={tasks} />
				</Suspense>
			</TasksProvider>
		</div>
	);
}
