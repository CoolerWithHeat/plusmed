/** @format */

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import UIBlocks from "./_components/blocks";
import { MaskInputDemo } from "./_components/external-sources";
import FormPart from "./_components/form-part";
import UiPart from "./_components/ui-part";
import { UsageWithForm } from "./_components/usage-with-form";
import SurveyRadio from "./_components/usage-with-form/ratio-group";

export default function ComponentsView() {
  const { addQueryParams, queryParams } = useQueryParamUtils();

  const current = queryParams.current || "ui-part";

  return (
    <Tabs
      className='m-4'
      defaultValue={current}
      onValueChange={(selected) => addQueryParams({ current: selected })}>
      <TabsList>
        <TabsTrigger value='ui-part'>Ui Part</TabsTrigger>
        <TabsTrigger value='form-part'>Form Part</TabsTrigger>
        <TabsTrigger value='external-sources'>External Sources</TabsTrigger>
        <TabsTrigger value='blocks'>Blocks</TabsTrigger>
      </TabsList>
      <TabsContent value='ui-part'>
        <UiPart />
      </TabsContent>
      <TabsContent value='form-part'>
        <FormPart />
      </TabsContent>
      <TabsContent value='external-sources'>
        <MaskInputDemo />
        <UsageWithForm />
        <SurveyRadio />
      </TabsContent>
      <TabsContent value='blocks'>
        <UIBlocks />
      </TabsContent>
    </Tabs>
  );
}
