export default function Footer({ text }: { text: string }) {
  return (
    <footer className="border-t border-white-to-grey-3 bg-white-to-grey-1 px-4 py-6 text-center text-black">
      {text}
    </footer>
  );
}
