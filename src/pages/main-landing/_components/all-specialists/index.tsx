/** @format */

import { ExpertCard } from "@/components/common/experts-card";
import { Input } from "@/components/ui";
import { MoveRight, Search } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";

const AllSpecialists = () => {
  const experts = [
    {
      id: "1",
      name: "Dr. Leila Rahim",
      avatar:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?cs=srgb&dl=pexels-italo-melo-881954-2379004.jpg&fm=jpg",
      rating: 4.1,
      direction: "Nefrolog, Qon zardoblari",
      experience: "10 yil",
      priceLabel: "2 daq/ 8000 UZS",
    },
    {
      id: "1",
      name: "Dr. Leila Rahim",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww",
      rating: 5.1,
      direction: "Nefrolog, Qon zardoblari",
      experience: "15 yil",
      priceLabel: "3 daq/ 8000 UZS",
    },
    {
      id: "1",
      name: "Dr. Leila Rahim",
      avatar:
        "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww",
      rating: 7.3,
      direction: "Nefrolog, Qon zardoblari",
      experience: "13 yil",
      priceLabel: "3 daq/ 9000 UZS",
    },
    {
      id: "1",
      name: "Dr. Leila Rahim",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTHdJ0prb6-Zqo1kkaJLsaDC8ch-XaUJBxwA&s",
      rating: 6.1,
      direction: "Nefrolog, Qon zardoblari",
      experience: "12 yil",
      priceLabel: "5 daq/ 15000 UZS",
    },
  ];

  return (
    <div>
      <div className='mx-6 '>
        <div className='*:my-6'>
          {/* <h1>Bosh sahifa Shifokorlar</h1>
          <h1>Barcha mutaxasislar</h1> */}

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className='text-[14px] text-black'>
                <BreadcrumbLink href='/'>Bosh sahifa</BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight />
              <BreadcrumbItem className='text-[14px] text-black'>
                <BreadcrumbLink href='/all-specialists'>
                  Shifokorlar
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1 className='text-[14px] text-black'>Barcha mutaxasislar</h1>
        </div>
        <div className='relative w-max max-w-sm my-6'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />

          <Input
            type='search'
            placeholder='Shifokor qidirish'
            className='pl-9'
          />
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2  m-4 lg:grid-cols-3  gap-4 md:gap-6'>
        {experts.map((expert) => (
          <ExpertCard
            className='border border-[rgba(0, 13, 36, 0.1)]'
            key={expert.id}
            {...expert}
            actions={{
              onChat: (id) => console.log("Chat:", id),
              onCall: (id) => console.log("Call:", id),
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AllSpecialists;
