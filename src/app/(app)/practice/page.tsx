"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/features/language/LanguageProvider";
import { getTrack } from "@/features/language/curriculum";
import { Card } from "@/components/ui/Card";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Pill } from "@/components/ui/Pill";

const SKILL_IMAGES: Record<string, string> = {
  writing: "/express-writing.png",
  reading: "/express-reading.png",
  listening: "/express-listening.png",
  speaking: "/express-speaking.png",
};

export default function PracticePage() {
  const { language, meta } = useLanguage();
  const track = getTrack(language);

  return (
    <div className="min-h-screen bg-[#f8f9fc] pt-24 pb-24 px-6">
      <div className="px-1 mt-2">
        <div className="flex items-center justify-between mb-5">
          <div>
            <SectionLabel className="mb-1">Навыки</SectionLabel>
            <h2 className="text-lg font-black text-gray-900">{meta.exam}</h2>
          </div>
          <Pill tone="pink">{meta.native}</Pill>
        </div>

        <div className="flex flex-col gap-4">
          {track.skills.map((skill) => {
            const image = SKILL_IMAGES[skill.key];
            const content = (
              <Card
                padding="md"
                radius="lg"
                className={`flex items-center justify-between ${
                  skill.href ? "hover:shadow-md transition-shadow group" : ""
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 h-14 bg-[#8B77E8]/10 rounded-2xl flex items-center justify-center shrink-0">
                    {image ? (
                      <Image src={image} alt={skill.title} width={40} height={40} className="object-contain" />
                    ) : (
                      <span className="text-lg font-black text-[#8B77E8]">{skill.title.slice(0, 1)}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-900">{skill.title}</h3>
                    <p className="text-gray-400 text-xs">{skill.desc}</p>
                  </div>
                </div>

                {skill.href ? (
                  <ChevronRight
                    size={20}
                    className="text-gray-300 group-hover:text-[#8B77E8] transition-colors shrink-0"
                  />
                ) : (
                  <Pill tone="brand">{skill.badge ?? "Скоро"}</Pill>
                )}
              </Card>
            );

            return skill.href ? (
              <Link key={skill.key} href={skill.href} className="block">
                {content}
              </Link>
            ) : (
              <div key={skill.key}>{content}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
