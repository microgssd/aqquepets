type P = { size?: number };
const base = (size = 22) => ({
  width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
});
export const IconShield = ({ size }: P) => (<svg {...base(size)}><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>);
export const IconHeart = ({ size }: P) => (<svg {...base(size)}><path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.6 5 6.8 5c2 0 3.6 1.2 5.2 3 1.6-1.8 3.2-3 5.2-3 3.2 0 5.2 3.3 3.8 6.4C19 15.6 12 20 12 20z" /></svg>);
export const IconSyringe = ({ size }: P) => (<svg {...base(size)}><path d="M18 2l4 4M15 5l4 4M8 12l4 4M3 21l4-4M17 7l-9.5 9.5-3-3L14 4z" /></svg>);
export const IconChip = ({ size }: P) => (<svg {...base(size)}><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg>);
export const IconTruck = ({ size }: P) => (<svg {...base(size)}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>);
export const IconChat = ({ size }: P) => (<svg {...base(size)}><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.4A8 8 0 1 1 21 12z" /></svg>);
export const IconBook = ({ size }: P) => (<svg {...base(size)}><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></svg>);
export const IconRefund = ({ size }: P) => (<svg {...base(size)}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 8v4l3 2" /></svg>);
export const IconVet = ({ size }: P) => (<svg {...base(size)}><path d="M12 6v12M6 12h12" /><rect x="3" y="3" width="18" height="18" rx="5" /></svg>);
export const IconHome = ({ size }: P) => (<svg {...base(size)}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>);
export const IconCheck = ({ size }: P) => (<svg {...base(size)}><path d="M5 12l5 5 9-10" /></svg>);
export const IconPaw = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="10" r="2.2" /><circle cx="9.5" cy="5.5" r="2.2" /><circle cx="14.5" cy="5.5" r="2.2" /><circle cx="18.5" cy="10" r="2.2" /><path d="M12 11.5c-3 0-6 3.6-6 6.2 0 1.8 1.5 2.6 3 2.3 1.2-.3 2-.8 3-.8s1.8.5 3 .8c1.5.3 3-.5 3-2.3 0-2.6-3-6.2-6-6.2z" /></svg>
);
