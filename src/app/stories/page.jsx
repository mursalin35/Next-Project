import Title from "@/components/Title";
import React from "react";
import devStory from "../../../public/dev-story.json";
import StoryCard from "@/components/StoryCart";

const Stories = () => {
  return (
    <div>
      <Title>Explore Stories of Developer</Title>
      <div className="mt-10">
        {devStory.map((story) => (
          <StoryCard key={story.id} story={story}></StoryCard>
        ))}
      </div>
    </div>
  );
};

export default Stories;
