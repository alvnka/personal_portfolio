import Chip from "@mui/material/Chip";
import type { ReactNode } from "react";
import {
  SiDart,
  SiDjango,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGo,
  SiGooglecloud,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRust,
  SiStripe,
  SiTypescript,
} from "react-icons/si";
import { FaApplePay, FaAws, FaGooglePay, FaMobileAlt } from "react-icons/fa";
import { HiOutlineCog } from "react-icons/hi";
import { palette } from "../theme/theme";

type TechChipProps = {
  label: string;
  size?: "small" | "medium";
};

type TechStyle = {
  icon: ReactNode;
  color: string;
  tint: string;
};

const normalizeLabel = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]/g, "");

const techStyles: Record<string, TechStyle> = {
  react: { icon: <SiReact />, color: palette.react, tint: palette.reactTint },
  reactnative: { icon: <SiReact />, color: palette.react, tint: palette.reactTint },
  typescript: { icon: <SiTypescript />, color: palette.typescript, tint: palette.typescriptTint },
  javascript: { icon: <SiJavascript />, color: palette.javascript, tint: palette.javascriptTint },
  rust: { icon: <SiRust />, color: palette.rust, tint: palette.rustTint },
  tauri: { icon: <SiRust />, color: palette.rust, tint: palette.rustTint },
  python: { icon: <SiPython />, color: palette.python, tint: palette.pythonTint },
  django: { icon: <SiDjango />, color: palette.django, tint: palette.djangoTint },
  nodejs: { icon: <SiNodedotjs />, color: palette.node, tint: palette.nodeTint },
  mongodb: { icon: <SiMongodb />, color: palette.mongodb, tint: palette.mongodbTint },
  mongoengine: { icon: <SiMongodb />, color: palette.mongodb, tint: palette.mongodbTint },
  firebase: { icon: <SiFirebase />, color: palette.firebase, tint: palette.firebaseTint },
  aws: { icon: <FaAws />, color: palette.aws, tint: palette.awsTint },
  awsall: { icon: <FaAws />, color: palette.aws, tint: palette.awsTint },
  googlecloud: { icon: <SiGooglecloud />, color: palette.googleCloud, tint: palette.googleCloudTint },
  gcp: { icon: <SiGooglecloud />, color: palette.googleCloud, tint: palette.googleCloudTint },
  stripe: { icon: <SiStripe />, color: palette.stripe, tint: palette.stripeTint },
  googlepay: { icon: <FaGooglePay />, color: palette.googlePay, tint: palette.googlePayTint },
  applepay: { icon: <FaApplePay />, color: palette.applePay, tint: palette.applePayTint },
  mpesa: { icon: <FaMobileAlt />, color: palette.mpesa, tint: palette.mpesaTint },
  amazons3: { icon: <FaAws />, color: palette.amazonS3, tint: palette.amazonS3Tint },
  googlecloudstorage: { icon: <SiGooglecloud />, color: palette.googleCloud, tint: palette.googleCloudTint },
  firebasestorage: { icon: <SiFirebase />, color: palette.firebaseStorage, tint: palette.firebaseStorageTint },
  postgresql: { icon: <SiPostgresql />, color: palette.postgres, tint: palette.postgresTint },
  go: { icon: <SiGo />, color: palette.go, tint: palette.goTint },
  materialui: { icon: <SiMui />, color: palette.mui, tint: palette.muiTint },
  dart: { icon: <SiDart />, color: palette.dart, tint: palette.dartTint },
  flutter: { icon: <SiFlutter />, color: palette.flutter, tint: palette.flutterTint },
  github: { icon: <SiGithub />, color: palette.github, tint: palette.githubTint },
  gitgithub: { icon: <SiGithub />, color: palette.github, tint: palette.githubTint },
  git: { icon: <SiGit />, color: palette.git, tint: palette.gitTint },
};

export default function TechChip({
  label,
  size = "small",
}: TechChipProps) {
  const normalizedLabel = normalizeLabel(label);
  const directMatch =
    techStyles[normalizedLabel] ||
    Object.entries(techStyles).find(([key]) => normalizedLabel.includes(key))?.[1];
  const style = directMatch || {
    icon: <HiOutlineCog />,
    color: palette.navySoft,
    tint: palette.backgroundAlt,
  };

  return (
    <Chip
      icon={
        <span
          style={{
            color: style.color,
            display: "inline-flex",
            alignItems: "center",
            fontSize: size === "small" ? 15 : 17,
          }}
        >
          {style.icon}
        </span>
      }
      label={label}
      size={size}
      variant="outlined"
      sx={{
        borderColor: style.color,
        bgcolor: style.tint,
        color: "text.primary",
        fontWeight: 600,
        px: 0.65,
        py: 0.45,
      }}
    />
  );
}
