export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-700 sm:flex-row">
        <p>
          © {new Date().getFullYear()} Himanshu. All rights
          reserved.
        </p>

        <div className="flex gap-6">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://leetcode.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            LeetCode
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}