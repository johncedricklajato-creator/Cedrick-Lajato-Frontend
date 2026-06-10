import type { CSSProperties, ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// ── Mobile breakpoint hook ──────────────────────────────────────────────────
function useIsMobile(breakpoint = 680) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth <= breakpoint
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    setIsMobile(mq.matches);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);
  return isMobile;
}

// ── Data ──────────────────────────────────────────────────────────────────────

// svg: inline SVG path for brand icons (simple-icons paths)
const languages: { name: string; svg: string; color: string }[] = [
  {
    name: "Java",
    color: "#f89820",
    svg: "M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.070-13.669.033-.856-.373.749-.891 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.698 14.977-1.820M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639",
  },
  {
    name: "Python",
    color: "#3776AB",
    svg: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.83l-.69.05-.59.08-.52.11-.43.15-.33.2-.25.24-.11.31-.06.41.06.43.11.31.25.26.33.21.43.15.52.11.59.09.69.04h3.23l.07.99-.01 1.77-.04.47-.11.4-.19.33-.27.26-.35.19-.42.13-.5.07-.59.01-.66-.04-.7-.1-.73-.17-.74-.24-.73-.32-.69-.39-.65-.46-.56-.53-.45-.6-.33-.68-.2-.76-.06-.84.08-.94.22-1 .37-1.03.55-1.03.72-1 .88-.95 1.04-.88 1.16-.8 1.24-.7 1.3-.59 1.31-.46 1.27-.33 1.19-.2.9-.1V3.5l.06-.6.13-.53.2-.45.27-.37.29-.3.34-.24.38-.18.38-.12.36-.09.32-.05.26-.02h4.74l.69-.06.59-.1.51-.14.42-.18.33-.22.24-.26.1-.31.06-.41-.06-.43-.1-.31-.24-.26-.33-.22-.42-.18-.51-.14-.59-.1-.69-.05H9.22l-.07-.99.01-1.78.04-.47.11-.39.19-.34.27-.26.35-.18.42-.14.5-.07.59-.01.66.04.7.1.73.17.74.24.73.32.7.39.65.47.56.52.45.6.33.68.2.77.06.84-.08.94-.22.99-.37 1.03-.55 1.04-.73 1-.87.95-1.04.88-1.16.8-1.24.7-1.3.59-1.3.45-1.27.33-1.19.19-.9.1v3.28l-.06.59-.12.54-.21.44-.26.38-.3.3-.34.24-.38.19-.38.12-.36.09-.32.05-.26.02H7.27zm-.43 8.25a1.22 1.22 0 100 2.44 1.22 1.22 0 000-2.44zm5.8 0a1.22 1.22 0 100 2.44 1.22 1.22 0 000-2.44z",
  },
  {
    name: "Dart",
    color: "#0175C2",
    svg: "M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787l8.105 8.104h8.948v-4.263h4.21V10.21L16.842 1h-4.263L4.784 4.784zM8.999 10.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0z",
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    svg: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
  },
  {
    name: "C++",
    color: "#00599C",
    svg: "M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.19-7.109-7.109S8.08 4.891 12 4.891c2.455 0 4.653 1.253 5.929 3.156l-2.932 1.696A3.554 3.554 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.555 3.555 0 0 0 3.007-1.661l2.932 1.637C16.703 17.847 14.479 19.109 12 19.109zm7.109-6.714h-.96v.96h-.96v-.96h-.96v-.96h.96v-.96h.96v.96h.96zm3.839 0h-.96v.96h-.96v-.96h-.96v-.96h.96v-.96h.96v.96h.96z",
  },
  {
    name: "C#",
    color: "#239120",
    svg: "M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.19-7.109-7.109S8.08 4.891 12 4.891c2.455 0 4.653 1.253 5.929 3.156l-2.932 1.696A3.554 3.554 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.555 3.555 0 0 0 3.007-1.661l2.932 1.637C16.703 17.847 14.479 19.109 12 19.109zm5.605-4.568l-.56.96h-.96l.56-.96-.56-.96h.96zm1.68-2.88h.96l-.56.96.56.96h-.96l-.56-.96z",
  },
];

const databases: { name: string; svg: string; color: string }[] = [
  {
    name: "PostgreSQL",
    color: "#4169E1",
    svg: "M17.128 0a10.134 10.134 0 0 0-2.755.403l-.063.02A10.922 10.922 0 0 0 12.6.258C11.422.238 10.41.524 9.594 1 8.79.721 7.122.24 5.364.336 4.14.403 2.804.775 1.79 1.82.385 3.265-.395 5.347.198 8.203c.183.86.489 1.734.99 2.608a9.367 9.367 0 0 0 1.385 1.975C4.2 14.08 4.524 16.892 4.56 17.18c.048.4.174 1.952 1.21 3.232.988 1.215 2.757 1.98 5.512 2.042 2.34.05 3.987-.465 5.061-1.229 1.075-.764 1.578-1.729 1.755-2.487.171-.737.136-1.424.047-1.926-.012-.07-.024-.128-.037-.194a5.57 5.57 0 0 0 .78-.406c.703-.44 1.256-1.04 1.256-1.04l.054-.06.037-.069s.247-.484.329-1.022c.049-.32.044-.662-.123-.99-.171-.335-.507-.575-.872-.694a3.467 3.467 0 0 0-.247-.063c.26-.664.438-1.37.535-2.064.155-1.116.1-2.23-.292-3.18C18.94.79 17.128 0 17.128 0zm-.25 1.09c.521.07.96.243 1.315.522.697.55 1.044 1.47 1.158 2.558.103.982.02 2.099-.232 3.148-.134.565-.32 1.122-.56 1.62a4.18 4.18 0 0 0-.299-.027c-.65-.033-1.21.144-1.543.67-.22.346-.306.8-.275 1.313.031.501.178 1.047.402 1.578.44 1.035 1.162 2.033 1.505 2.586-.18.178-.409.357-.685.507-.37.2-.793.335-1.13.362a.336.336 0 0 0-.077.015 9.348 9.348 0 0 0-.033-.29c-.13-1.009-.51-2.897-1.6-3.865-.263-.234-.575-.383-.876-.42a1.08 1.08 0 0 0-.63.114 1.01 1.01 0 0 0-.377.37c-.299.49-.268 1.17-.035 1.966.237.81.68 1.682 1.154 2.495.127.22.255.432.38.636-.605.42-1.57.77-3.109.737-2.42-.052-3.84-.714-4.586-1.63-.672-.826-.782-1.913-.822-2.257l-.005-.039c-.04-.322-.347-2.92 2.826-4.953a.536.536 0 0 0 .06-.04 7.043 7.043 0 0 0 1.139-1.083 7.578 7.578 0 0 0 1.47-3.31l.01-.055.003-.056c.01-.16.013-.316.013-.468 0-.558-.06-1.074-.18-1.52.146-.018.298-.034.456-.048.44-.04.928-.058 1.427-.031zm-2.023.292c.056.337.088.727.088 1.152 0 .14-.003.283-.01.43a6.499 6.499 0 0 1-1.27 2.855 5.964 5.964 0 0 1-.97.918c-2.239 1.488-3.468 3.44-3.837 5.215a6.01 6.01 0 0 0-.138 1.465 6.756 6.756 0 0 1-1.424-1.72c-.44-.794-.706-1.57-.86-2.297C6 6.043 6.689 4.309 7.816 3.158c.89-.912 2.01-1.22 3.016-1.275a7.38 7.38 0 0 1 1.875.153c.13.03.256.064.375.099a2.75 2.75 0 0 1-.027.053c-.162.309-.31.666-.428 1.07a.537.537 0 1 0 1.031.3 4.72 4.72 0 0 1 .37-.924 2.68 2.68 0 0 1 .077-.152c.03.003.059.004.088.007l.437.047zm3.948 9.346c.127.006.247.02.355.045.2.047.33.114.4.17.134.108.13.185.085.403-.05.24-.177.559-.33.894-.098-.155-.199-.316-.295-.48-.418-.724-.79-1.514-.98-2.143-.092-.315-.117-.569-.096-.734.017-.13.055-.185.104-.22a.21.21 0 0 1 .12-.03c.19-.006.446.11.637.095zm-11.51 5.77l.027.004c.038.236.114.657.27 1.133.265.814.792 1.86 1.866 2.726.618.5 1.418.94 2.4 1.215a9.498 9.498 0 0 1-.969-.023c-2.408-.052-3.788-.706-4.54-1.64-.344-.423-.526-.925-.63-1.395.148-.134.38-.309.687-.512.244-.159.534-.323.854-.473l.035-.035zm9.77.936c.067.34.098.694.039.96-.114.49-.408 1.13-1.2 1.68-.347.246-.794.475-1.364.64.17-.254.342-.52.507-.793a14.1 14.1 0 0 0 1.01-2.122c.36.02.712.083 1.008.173l.001-.538z",
  },
  {
    name: "Supabase",
    color: "#3ECF8E",
    svg: "M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C.09 12.888.664 14.12 1.8 14.12h9.21l.114 8.843c.015.987 1.26 1.41 1.874.638l9.262-11.653c.674-.837.1-2.07-1.036-2.07h-9.21L11.9 1.036z",
  },
  {
    name: "REST API",
    color: "#22c55e",
    svg: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z",
  },
  {
    name: "GraphQL",
    color: "#E10098",
    svg: "M14.051 2.751l4.935 2.85c.816-.585 1.95-.433 2.574.382.624.816.433 1.982-.382 2.574v5.699c.815.593 1.006 1.759.382 2.574-.624.815-1.758 1.007-2.574.382l-4.935 2.85c0 1.006-.816 1.822-1.822 1.822s-1.822-.816-1.822-1.822l-4.935-2.85c-.816.625-1.95.433-2.574-.382-.624-.815-.433-1.981.382-2.574V8.557c-.815-.592-1.006-1.758-.382-2.574.624-.815 1.758-1.006 2.574-.382l4.935-2.85c0-1.006.816-1.822 1.822-1.822s1.822.816 1.822 1.822zm-1.228 1.906L8.888 7.108l5.013 2.893v5.786l3.935-2.273V7.485l-5.013-2.828zm-2.278 11.662l4.935-2.85v-5.7L10.545 4.98 5.532 7.827v5.7l5.013 2.792zm-5.935-2.85l3.936 2.274V9.957L5.61 7.086v5.383zm11.87 0V7.086l-3.013 1.736v5.7l3.013 1.647z",
  },
  {
    name: "MySQL",
    color: "#4479A1",
    svg: "M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.191.214.29.054.104.1.214.154.333l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.182-.181zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 1.807.384 3.651.426 5.53zm4.26 0H8.95v-2.898c0-.9-.343-1.35-1.03-1.35-.598 0-.997.4-1.064 1.017v3.23h-1.08V14.99h1.08v.95c.34-.65.907-1.012 1.594-1.012 1.079 0 1.62.74 1.62 2.167v1.6zm3.375.15c-1.59 0-2.194-1.048-2.194-2.794 0-1.773.636-2.83 2.224-2.83 1.573 0 2.164 1.063 2.164 2.822 0 1.753-.606 2.802-2.194 2.802zm.025-.83c.704 0 1.078-.62 1.078-1.99 0-1.337-.367-1.958-1.078-1.958-.713 0-1.103.625-1.103 1.975 0 1.352.376 1.974 1.103 1.974zm5.29.83c-.694 0-1.203-.347-1.494-.988l-.01.89h-1.066v-7.54h1.075v2.92c.295-.617.79-.948 1.485-.948 1.188 0 1.762.96 1.762 2.742 0 1.83-.602 2.924-1.752 2.924zm-.357-4.95c-.587 0-.997.37-1.13 1.013v1.975c.133.624.543.984 1.13.984.724 0 1.095-.62 1.095-1.984 0-1.325-.363-1.988-1.095-1.988zm5.167.36c-.31 0-.617.162-.82.474v3.116h-1.08V14.99h1.08v.97c.275-.666.73-1.028 1.369-1.028.11 0 .213.01.284.03l-.015 1.116c-.106-.02-.23-.037-.34-.037l.522.014z",
  },
];

const tools: { name: string; svg: string; color: string }[] = [
  {
    name: "Git",
    color: "#F05032",
    svg: "M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187",
  },
  {
    name: "GitHub",
    color: "#fff",
    svg: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    name: "VS Code",
    color: "#007ACC",
    svg: "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z",
  },
  {
    name: "Figma",
    color: "#F24E1E",
    svg: "M5.277 0A5.277 5.277 0 0 0 0 5.277v.083A5.277 5.277 0 0 0 5.277 10.637h.56v.083a5.277 5.277 0 0 0 5.276 5.277h.084a5.277 5.277 0 0 0 5.277-5.277v-.083h.084A5.277 5.277 0 0 0 16.558 5.36a5.277 5.277 0 0 0-5.277-5.277H5.277zm0 1.395h6.004a3.882 3.882 0 0 1 3.882 3.882 3.882 3.882 0 0 1-3.882 3.882h-6.004A3.882 3.882 0 0 1 1.395 5.36v-.083A3.882 3.882 0 0 1 5.277 1.395zm0 8.847h.56v.083a3.882 3.882 0 0 1-3.882 3.882A3.882 3.882 0 0 1 .56 10.325a3.882 3.882 0 0 1 3.882-3.882h.835zm6.004 0a3.882 3.882 0 0 1 3.882 3.882 3.882 3.882 0 0 1-3.882 3.882 3.882 3.882 0 0 1-3.882-3.882v-.083h.084a3.882 3.882 0 0 1 3.798-3.799z",
  },
  {
    name: "Vercel",
    color: "#fff",
    svg: "M24 22.525H0l12-21.05 12 21.05z",
  },
  {
    name: "Docker",
    color: "#2496ED",
    svg: "M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z",
  },
  {
    name: "NetBeans",
    color: "#1B6AC6",
    svg: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.5l7.5 4.33v6.34L12 19.5l-7.5-4.33V8.83L12 4.5zm0 1.155L5.5 9.463v5.074L12 18.345l6.5-3.808V9.463L12 5.655zM9 9l6 3-6 3V9z",
  },
  {
    name: "Cursor",
    color: "#fff",
    svg: "M11.925 0 24 6.857v10.286L11.925 24 0 17.143V6.857L11.925 0zm0 2.308L2.308 7.692v8.616l9.617 5.384 9.617-5.384V7.692L11.925 2.308zm0 3.461 6.232 3.496v6.47l-6.232 3.497-6.232-3.497v-6.47l6.232-3.496zm0 2.307-3.924 2.2v4.448l3.924 2.2 3.924-2.2V10.276l-3.924-2.2z",
  },
];

const competencies = [
  "Distributed Systems Design",
  "CI/CD Pipeline Automation",
  "Agile & Scrum Leadership",
  "Security-First Architecture",
];

const roadmap = [
  {
    title:    "Web3 & Smart Contracts",
    desc:     "Deep diving into Solidity and Ethereum ecosystem for decentralized applications.",
    badge:    "Current Focus",
    active:   true,
    align:    "left" as const,
  },
  {
    title:    "Machine Learning Ops",
    desc:     "Mastering the deployment and lifecycle management of ML models at scale.",
    badge:    "Q3 2026",
    active:   false,
    align:    "right" as const,
  },
  {
    title:    "Advanced Rust Systems",
    desc:     "Exploring low-level kernel development and high-performance networking with Rust.",
    badge:    "Upcoming",
    active:   false,
    align:    "left" as const,
  },
];

// ── Shared styles ─────────────────────────────────────────────────────────────

const glassCard: CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  backdropFilter: "blur(14px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 16,
  transition: "border-color 0.3s ease, box-shadow 0.3s ease",
};

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({ icon, label }: { icon: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#22c55e", marginBottom: 10 }}>
      <span className="material-symbols-outlined" style={{ fontSize: 26 }}>{icon}</span>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#22c55e" }}>
        {label}
      </span>
    </div>
  );
}

function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Inline brand SVG icon
function BrandIcon({ svg, color, size = 22 }: { svg: string; color: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d={svg} />
    </svg>
  );
}

// Infinite scrolling carousel
function SkillCarousel({ items }: { items: typeof languages }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", width: "100%", padding: "20px 0" }} aria-hidden="true">
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "expertise-scroll 30s linear infinite",
          gap: 40,
          paddingInline: 16,
        }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              cursor: "default",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 10,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <BrandIcon svg={item.svg} color={item.color} size={22} />
            </div>
            <span style={{ fontFamily: "monospace", fontSize: "1rem", color: "#e2e2e8", whiteSpace: "nowrap" }}>
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function ExpertisePage() {
  const roadmapRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(680);

  const { scrollYProgress } = useScroll({
    target: roadmapRef,
    offset: ["start center", "end center"],
  });

  const spineHeight = useSpring(scrollYProgress, { stiffness: 80, damping: 22, restDelta: 0.001 });

  return (
    <div style={{ position: "relative", overflow: "hidden" }}>

      {/* Ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", left: "50%", top: "2%",
          width: 700, height: 500, borderRadius: "999px",
          background: "radial-gradient(circle, rgba(34,197,94,0.1), transparent 68%)",
          filter: "blur(80px)", transform: "translateX(-50%)",
          pointerEvents: "none", zIndex: 0,
        }}
      />

      {/* ── Hero ── */}
      <section style={{ position: "relative", zIndex: 1, paddingTop: 48, paddingBottom: 24, textAlign: "center" }}>
        <div style={{ maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto", padding: "0 24px" }}>
          <FadeUp>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "4px 14px", borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.04)",
              marginBottom: 14,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", animation: "pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8" }}>
                Technical Arsenal
              </span>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 style={{ fontSize: "clamp(2.8rem,8vw,5rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", margin: "0 0 12px", color: "#f8fafc" }}>
              Expertise <span style={{ color: "#22c55e" }}>Evolved</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p style={{ fontSize: "1.05rem", color: "#94a3b8", lineHeight: 1.65, maxWidth: 560, margin: "0 auto" }}>
              A curated showcase of my engineering stack, from low-level systems to
              high-performance cloud architectures.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── Content ── */}
      <div style={{ maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto", padding: "0 24px 48px", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Programming Languages — carousel */}
        <FadeUp>
          <motion.div
            style={glassCard}
            whileHover={{ borderColor: "rgba(34,197,94,0.35)", boxShadow: "0 20px 50px -16px rgba(0,0,0,0.5)" }}
          >
            <div style={{ padding: "28px 28px 0" }}>
              <SectionLabel icon="terminal" label="Foundation" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0 0 6px", color: "#f8fafc" }}>Programming Languages</h2>
              <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: 0 }}>
                Building with type safety, performance, and scalability in mind across diverse paradigms.
              </p>
            </div>
            <SkillCarousel items={languages} />
          </motion.div>
        </FadeUp>

        {/* Database & Backend — icon grid */}
        <FadeUp delay={0.06}>
          <motion.div
            style={glassCard}
            whileHover={{ borderColor: "rgba(34,197,94,0.35)", boxShadow: "0 20px 50px -16px rgba(0,0,0,0.5)" }}
          >
            <div style={{ padding: 28 }}>
              <SectionLabel icon="database" label="Infrastructure" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0 0 6px", color: "#f8fafc" }}>Database &amp; Backend</h2>
              <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: "0 0 22px" }}>
                Architecting high-availability systems with robust data management and efficient query patterns.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
                {databases.map((db, i) => (
                  <motion.div
                    key={db.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    whileHover={{ y: -4, borderColor: "rgba(34,197,94,0.5)", background: "rgba(255,255,255,0.06)" }}
                    style={{
                      padding: "18px 12px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 12,
                      textAlign: "center",
                      cursor: "default",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                      <BrandIcon svg={db.svg} color={db.color} size={28} />
                    </div>
                    <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#e2e2e8" }}>{db.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </FadeUp>

        {/* Tools + Competencies — side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,380px),1fr))", gap: 20 }}>

          {/* Tools */}
          <FadeUp delay={0.04}>
            <motion.div
              style={{ ...glassCard, padding: 24, height: "100%" }}
              whileHover={{ borderColor: "rgba(34,197,94,0.35)" }}
            >
              <SectionLabel icon="construction" label="Ecosystem" />
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, margin: "0 0 16px", color: "#f8fafc" }}>Tools &amp; Ecosystem</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 10 }}>
                {tools.map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    whileHover={{ borderColor: "rgba(34,197,94,0.5)", background: "rgba(255,255,255,0.07)", y: -3 }}
                    style={{
                      padding: "14px 10px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 12,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                      cursor: "default",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <BrandIcon svg={t.svg} color={t.color} size={24} />
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#94a3b8", textAlign: "center", lineHeight: 1.2 }}>
                      {t.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </FadeUp>

          {/* Core Competencies */}
          <FadeUp delay={0.08}>
            <motion.div
              style={{ ...glassCard, padding: 24, height: "100%" }}
              whileHover={{ borderColor: "rgba(34,197,94,0.35)" }}
            >
              <SectionLabel icon="psychology" label="Soft Skills" />
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, margin: "0 0 16px", color: "#f8fafc" }}>Core Competencies</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {competencies.map((c, i) => (
                  <motion.li
                    key={c}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.88rem", color: "#94a3b8" }}
                  >
                    <span className="material-symbols-outlined" style={{ color: "#22c55e", fontSize: 18, flexShrink: 0 }}>check_circle</span>
                    {c}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </FadeUp>
        </div>

        {/* ── Learning Roadmap ── */}
        <FadeUp delay={0.04}>
          <div style={{ padding: "32px 0 0", textAlign: "center" }}>
            <p style={{ color: "#22c55e", fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10 }}>
              Always Growing
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, margin: "0 0 10px", color: "#f8fafc" }}>
              Learning <span style={{ color: "#22c55e" }}>Roadmap</span>
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#94a3b8", maxWidth: 480, margin: "0 auto 32px" }}>
              Exploring the frontiers of technology to stay at the cutting edge of engineering.
            </p>
          </div>

          {/* Roadmap items */}
          <div
            ref={roadmapRef}
            style={{ position: "relative", maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 28 }}
          >
            {/* Spine */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: isMobile ? "15px" : "50%",
                top: 0, bottom: 0,
                width: 2, background: "rgba(255,255,255,0.06)",
                transform: isMobile ? "none" : "translateX(-50%)",
                borderRadius: 999, overflow: "hidden",
                pointerEvents: "none",
              }}
            >
              <motion.div
                style={{
                  width: "100%", height: "100%", scaleY: spineHeight,
                  transformOrigin: "top center",
                  background: "linear-gradient(to bottom, #22c55e, #4be277)",
                  borderRadius: 999, boxShadow: "0 0 14px rgba(34,197,94,0.4)",
                }}
              />
            </div>

            {roadmap.map((item, i) => {
              const isLeft = item.align === "left";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "32px 1fr" : "1fr 48px 1fr",
                    alignItems: isMobile ? "start" : "center",
                    gap: 0,
                  }}
                >
                  {isMobile ? (
                    /* Mobile: node on left, content on right */
                    <>
                      <div style={{ display: "flex", justifyContent: "center", paddingTop: 4 }}>
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.08 + 0.1, type: "spring", stiffness: 200, damping: 16 }}
                          style={{
                            width: 28, height: 28, borderRadius: "50%",
                            background: "#111317",
                            border: `2px solid ${item.active ? "#22c55e" : "rgba(255,255,255,0.15)"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            boxShadow: item.active ? "0 0 14px rgba(34,197,94,0.35)" : "none",
                            flexShrink: 0,
                          }}
                        >
                          <span style={{ width: 7, height: 7, borderRadius: "50%", background: item.active ? "#22c55e" : "rgba(255,255,255,0.2)" }} />
                        </motion.div>
                      </div>
                      <div style={{ paddingLeft: 14 }}>
                        <span style={{
                          display: "inline-block", padding: "3px 10px", borderRadius: 6,
                          background: item.active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.06)",
                          color: item.active ? "#22c55e" : "#94a3b8",
                          fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const,
                          marginBottom: 8,
                        }}>{item.badge}</span>
                        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#f8fafc", margin: "0 0 6px" }}>{item.title}</h3>
                        <p style={{ fontSize: "0.8rem", color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>{item.desc}</p>
                      </div>
                    </>
                  ) : (
                    /* Desktop: alternating left/right */
                    <>
                      {/* Left slot */}
                      <div style={{ paddingRight: 20, textAlign: "right" }}>
                        {isLeft ? (
                          <div>
                            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#f8fafc", margin: "0 0 6px" }}>{item.title}</h3>
                            <p style={{ fontSize: "0.8rem", color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>{item.desc}</p>
                          </div>
                        ) : (
                          <span style={{
                            display: "inline-block", padding: "3px 10px", borderRadius: 6,
                            background: item.active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.06)",
                            color: item.active ? "#22c55e" : "#94a3b8",
                            fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const,
                            animation: item.active ? "pulse-dot 2s ease-in-out infinite" : "none",
                          }}>{item.badge}</span>
                        )}
                      </div>

                      {/* Node */}
                      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.08 + 0.1, type: "spring", stiffness: 200, damping: 16 }}
                          style={{
                            width: 36, height: 36, borderRadius: "50%",
                            background: "#111317",
                            border: `2px solid ${item.active ? "#22c55e" : "rgba(255,255,255,0.15)"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            boxShadow: item.active ? "0 0 14px rgba(34,197,94,0.35)" : "none",
                            animation: item.active ? "pulse-node 2.5s cubic-bezier(0.455,0.03,0.515,0.955) infinite" : "none",
                            zIndex: 2, flexShrink: 0,
                          }}
                        >
                          <span style={{ width: 8, height: 8, borderRadius: "50%", background: item.active ? "#22c55e" : "rgba(255,255,255,0.2)" }} />
                        </motion.div>
                      </div>

                      {/* Right slot */}
                      <div style={{ paddingLeft: 20, textAlign: "left" }}>
                        {!isLeft ? (
                          <div>
                            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#f8fafc", margin: "0 0 6px" }}>{item.title}</h3>
                            <p style={{ fontSize: "0.8rem", color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>{item.desc}</p>
                          </div>
                        ) : (
                          <span style={{
                            display: "inline-block", padding: "3px 10px", borderRadius: 6,
                            background: item.active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.06)",
                            color: item.active ? "#22c55e" : "#94a3b8",
                            fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const,
                          }}>{item.badge}</span>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </FadeUp>

        {/* ── CTA ── */}
        <FadeUp delay={0.04}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            style={{
              ...glassCard,
              padding: "40px 32px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              background: "radial-gradient(circle at 50% 0, rgba(34,197,94,0.1), transparent 24rem), rgba(255,255,255,0.03)",
              marginTop: 12,
            }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem,4vw,2.4rem)", fontWeight: 800, lineHeight: 1.15, margin: "0 0 10px", color: "#f8fafc" }}>
              Ready to see these skills in <span style={{ color: "#22c55e" }}>action?</span>
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#94a3b8", maxWidth: 440, margin: "0 auto 22px", lineHeight: 1.6 }}>
              I translate technical proficiency into tangible business value. Browse my portfolio to see real-world implementations.
            </p>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "#22c55e", color: "#001a0a",
                fontWeight: 700, fontSize: "0.9rem",
                padding: "12px 28px", borderRadius: 999,
                textDecoration: "none",
              }}
            >
              Explore Projects
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </motion.a>
          </motion.div>
        </FadeUp>

      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes expertise-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pulse-node {
          0%   { box-shadow: 0 0 0 0   rgba(34,197,94,0.45); }
          70%  { box-shadow: 0 0 0 10px rgba(34,197,94,0);   }
          100% { box-shadow: 0 0 0 0   rgba(34,197,94,0);   }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
