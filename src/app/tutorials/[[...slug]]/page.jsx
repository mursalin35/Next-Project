import Title from "@/components/Title";
import React from "react";

const TutorialsPage = async ({ params }) => {
  //   const { technology, topic, pages, page_no, subject } = await params;
  const { slug } = await params;
  const [technology, topic, , page_no, subject] = slug || [];
  console.log(slug);
  // console.log(result)
  return (
    <div>
      <Title>{technology} This is Tutorials page</Title>
      <h2 className="border-b-2 border-amber-400">{topic}</h2> <br />
      <div className="flex justify-between ">
        <h3 className="font-bold">{subject}</h3>
        <p>Page no: {page_no}</p>
      </div>
    </div>
  );
};

export default TutorialsPage;
