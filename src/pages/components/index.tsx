import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui"

const AllComponents = () => {
  return (
    <div>
          <section className="space-y-12 py-10">

              {/* ------------------------
          1) ODDIY ACCORDION
      ------------------------- */}
              <div>
                  <h2 className="text-xl font-semibold mb-4">Oddiy Accordion</h2>

                  <Accordion type="single" collapsible>
                      <AccordionItem value="item-1">
                          <AccordionTrigger>Bu nima?</AccordionTrigger>
                          <AccordionContent>
                              Bu Shadcn UI Accordion’ning oddiy varianti.
                          </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="item-2">
                          <AccordionTrigger>Qanday ishlaydi?</AccordionTrigger>
                          <AccordionContent>
                              Triggerga bosilganda content pastga ochiladi.
                          </AccordionContent>
                      </AccordionItem>
                  </Accordion>
              </div>

              {/* ------------------------
          2) MULTIPLE OPEN ACCORDION
      ------------------------- */}
              <div>
                  <h2 className="text-xl font-semibold mb-4">Bir vaqtning o‘zida bir nechta ochiladigan variant</h2>

                  <Accordion type="multiple">
                      <AccordionItem value="m1">
                          <AccordionTrigger>1-savol</AccordionTrigger>
                          <AccordionContent>
                              Bu variantda bir nechta accordion birga ochiq tura oladi.
                          </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="m2">
                          <AccordionTrigger>2-savol</AccordionTrigger>
                          <AccordionContent>
                              "type='multiple'" deb belgilansa, cheksiz ochiladi.
                          </AccordionContent>
                      </AccordionItem>
                  </Accordion>
              </div>

              {/* ------------------------
          3) ICON ROTATION (trigger icon aylanishi)
      ------------------------- */}
              <div>
                  <h2 className="text-xl font-semibold mb-4">Icon rotation bilan Accordion</h2>

                  <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="rot1">
                          <AccordionTrigger className="flex justify-between">
                              Menyuni oching
                          </AccordionTrigger>
                          <AccordionContent>
                              Trigger ichida SVG bo‘lsa, u avtomatik rotate bo‘ladi (shadcn stili).
                          </AccordionContent>
                      </AccordionItem>
                  </Accordion>
              </div>

              {/* ------------------------
          4) BORDER VARIANT (FAQ ko‘rinish)
      ------------------------- */}
              <div>
                  <h2 className="text-xl font-semibold mb-4">Border bilan Accordion (FAQ style)</h2>

                  <Accordion type="single" collapsible className="divide-y rounded-lg border">
                      <AccordionItem value="faq1">
                          <AccordionTrigger className="px-4">Sayt narxlari qanday?</AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                              Narxlar loyihaga qarab kelishiladi.
                          </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="faq2">
                          <AccordionTrigger className="px-4">Qaysi texnologiyalar ishlatiladi?</AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                              Frontend — React + Tailwind + Shadcn UI. Backend — Java Spring Boot.
                          </AccordionContent>
                      </AccordionItem>
                  </Accordion>
              </div>

              {/* ------------------------
          5) CARD ichida Accordion (INSET VARIANT)
      ------------------------- */}
              <div>
                  <h2 className="text-xl font-semibold mb-4">Card ichida (Inset) Accordion</h2>

                  <div className="rounded-xl border p-6 shadow-sm">
                      <Accordion type="single" collapsible>
                          <AccordionItem value="in1">
                              <AccordionTrigger>Profil sozlamalari</AccordionTrigger>
                              <AccordionContent>
                                  Bu accordion card ichida juda chiroyli ko‘rinadi.
                              </AccordionContent>
                          </AccordionItem>

                          <AccordionItem value="in2">
                              <AccordionTrigger>Xavfsizlik</AccordionTrigger>
                              <AccordionContent>
                                  Parollar, 2FA, email tekshirish va boshqalar.
                              </AccordionContent>
                          </AccordionItem>
                      </Accordion>
                  </div>
              </div>

          </section>
    </div>
  )
}

export default AllComponents