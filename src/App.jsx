import { ArrowUpRight, Mail } from "lucide-react";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card";

const profile = {
  name: "김코딩",
  role: "프론트엔드 개발자",
  intro:
    "사용자가 편하게 느끼는 웹 서비스를 만드는 것을 좋아합니다. React를 공부하며 작은 아이디어를 꾸준히 프로젝트로 만들어가고 있습니다.",
  location: "Seoul, Korea",
  email: "hello@example.com",
  avatarText: "KC",
};

const links = [
  {
    label: "GitHub",
    url: "https://github.com/",
  },
  {
    label: "Blog",
    url: "https://velog.io/",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/",
  },
];

const projects = [
  {
    title: "오늘의 할 일",
    description:
      "할 일을 등록하고 완료 상태를 관리하는 심플한 투두 앱입니다.",
    tags: ["React", "CSS", "LocalStorage"],
    url: "https://example.com",
  },
  {
    title: "날씨 카드",
    description:
      "도시별 현재 날씨를 카드 형태로 보여주는 반응형 웹 페이지입니다.",
    tags: ["API", "Responsive", "JavaScript"],
    url: "https://example.com",
  },
  {
    title: "포트폴리오 갤러리",
    description:
      "이미지와 설명을 함께 정리해 작업물을 보기 좋게 소개하는 페이지입니다.",
    tags: ["Vite", "React", "Grid"],
    url: "https://example.com",
  },
];

export default function App() {
  return (
    <main className="page-shell">
      <section className="profile-hero" aria-labelledby="profile-title">
        <div className="profile-copy">
          <p className="eyebrow">{profile.location}</p>
          <h1 id="profile-title">{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="intro">{profile.intro}</p>
        </div>

        <div className="profile-visual" aria-label={`${profile.name} 프로필`}>
          <div className="avatar">{profile.avatarText}</div>
          <div>
            <p className="visual-label">Available for collaboration</p>
            <a className="contact-inline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>
      </section>

      <section className="links-section" aria-label="주요 링크">
        {links.map((link) => (
          <Button
            asChild
            className="link-button"
            key={link.label}
            variant="outline"
          >
            <a href={link.url} rel="noreferrer" target="_blank">
              <span>{link.label}</span>
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.4} />
            </a>
          </Button>
        ))}
      </section>

      <section className="projects-section" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-title">프로젝트</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <Card className="project-card" key={project.title}>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>

              <CardContent
                className="tag-list"
                aria-label={`${project.title} 기술`}
              >
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </CardContent>

              <CardFooter>
                <Button asChild className="project-link" variant="secondary">
                  <a href={project.url} rel="noreferrer" target="_blank">
                    <span>자세히 보기</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={2.4}
                    />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="contact-section" aria-label="문의하기">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>함께 이야기해요</h2>
        </div>
        <Button asChild className="contact-button" size="lg">
          <a href={`mailto:${profile.email}`}>
            <Mail aria-hidden="true" size={18} strokeWidth={2.4} />
            <span>문의하기</span>
          </a>
        </Button>
      </section>
    </main>
  );
}
