import MainLayout from "@/components/layout/MainLayout";
import CalendarView from "@/components/ui/CalendarView";
import React from "react";

const Homepage = () => {
  return (
    <>
      <MainLayout>
        <div className="container mx-auto px-4 py-4 lg:py-16">
          <h2 className="text-3xl mb-6">Hi, Amanda</h2>
          <CalendarView />
        </div>
      </MainLayout>
    </>
  );
};

export default Homepage;
