"use client"

import ApiProvider from "@/components/ApiProvider";
import Modal from "@/components/core/Modal/Modal";
import StoreProvider from "@/components/StoreProvider";
import {HeroUIProvider} from '@heroui/react'


export default function Providers({ children }) {
  return (
        <ApiProvider>
          <StoreProvider>
            <HeroUIProvider >
              {children}
              <Modal />
            </HeroUIProvider>
          </StoreProvider>    
        </ApiProvider>
  );
}
