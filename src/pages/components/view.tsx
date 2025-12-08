import UiPart from "./_components/ui-part";
import { Tabs, TabsContent, TabsTrigger } from "@/components/ui";
import FormPart from "./_components/form-part";

export default function ComponentsView() {
  return (
    <div>
      <Tabs>
        <TabsTrigger value="ui-part">Ui Part</TabsTrigger>
        <TabsTrigger value="form-part">Form Part</TabsTrigger>
        <TabsContent value="ui-part">
          <UiPart />
        </TabsContent>
        <TabsContent value="form-part">
          <FormPart />
        </TabsContent>
      </Tabs>
    </div>
  );
}
