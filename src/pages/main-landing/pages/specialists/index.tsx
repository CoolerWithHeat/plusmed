/** @format */

import { MoveRight, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
import { H2 } from "@/components/typography";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { experts } from "@/mock-data";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { RefinerDrawer } from "./_components/refiner";

const Specialists = () => {
  const navigate = useNavigate();
  return (
    <section className='overflow-hidden py-6'>
      <div className='container mx-auto'>
        <div className='*:my-3'>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className='text-sm text-foreground'>
                <BreadcrumbLink href='/'>Bosh sahifa</BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              <BreadcrumbItem className='text-sm text-foreground'>
                <BreadcrumbLink href='/specialists'>Shifokorlar</BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <H2 className='border-none font-montserrat lg:text-xl py-0'>
            Barcha mutaxasislar
          </H2>
        </div>
        <div className='flex flex-col gap-3'>
          <div className='flex flex-col md:flex-row justify-between items-center '>
            <div>
              <InputGroup className='w-fit h-[34px]'>
                <InputGroupInput placeholder='Shifokor qidirish' />
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
              </InputGroup>
            </div>
            <div className='flex flex-col md:flex-row gap-3 '>
              <Select>
                <SelectTrigger className='w-auto '>
                  <SelectValue placeholder='Mutaxasislik turini tanlang' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Mutaxasislik</SelectLabel>
                    <SelectItem value='Nefrolog'>Nefrolog</SelectItem>
                    <SelectItem value='Terapevt'>Terapevt</SelectItem>
                    <SelectItem value='Urolog'>Urolog</SelectItem>
                    <SelectItem value='Reabilitolog'>Reabilitolog</SelectItem>
                    <SelectItem value='Psixolog'>Psixolog</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className='w-auto'>
                  <SelectValue placeholder='Hududni tanlang' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Hudud</SelectLabel>
                    <SelectItem value='Toshkent'>Toshkent</SelectItem>
                    <SelectItem value='Toshkent vil'>Toshkent vil</SelectItem>
                    <SelectItem value='Andijon'>Andijon</SelectItem>
                    <SelectItem value='Buhoro'>Buhoro</SelectItem>
                    <SelectItem value="Farg'ona">Farg'ona</SelectItem>
                    <SelectItem value='Jizzah'>Jizzah</SelectItem>
                    <SelectItem value='Namangan'>Namangan</SelectItem>
                    <SelectItem value='Navoiy'>Navoiy</SelectItem>
                    <SelectItem value='Qashqadaryo'>Qashqadaryo</SelectItem>
                    <SelectItem value='Samarqand'>Samarqand</SelectItem>
                    <SelectItem value='Sirdaryo'>Sirdaryo</SelectItem>
                    <SelectItem value='Surxondaryo'>Surxondaryo</SelectItem>
                    <SelectItem value='Xorazm'>Xorazm</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <RefinerDrawer />
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6'>
            {experts.map((expert) => (
              <ExpertCard
                className='border border-[rgba(0, 13, 36, 0.1)]'
                key={expert.id}
                {...expert}
                onClick={() => navigate(`/specialists/${expert.id}`)}
                actions={{
                  onChat: (id) => console.log("Chat:", id),
                  onCall: (id) => console.log("Call:", id),
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specialists;
