import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BDES2302 - Collaborative Webpage",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-[system-ui,sans-serif] text-[#212529]">
      <div className="mx-auto w-full px-3 py-12 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        <h1 className="mb-2 text-[calc(1.375rem+1.5vw)] leading-[1.2] font-medium min-[1200px]:text-[2.5rem]">
          Hello 👋 World 🌎
        </h1>
        <p className="mb-4 text-xl leading-normal font-light">
          This is a collaborative web page set up for the BDES2302 (Fall 26)
          cohort.
        </p>

        <div className="overflow-x-auto">
          <table className="mb-4 w-full min-w-[700px] table-fixed border-collapse text-left leading-normal">
            <thead className="bg-[#212529] text-white">
              <tr>
                <th scope="col" className="border-b border-[#373b3e] p-2">Member ID</th>
                <th scope="col" className="border-b border-[#373b3e] p-2">Name</th>
                <th scope="col" className="border-b border-[#373b3e] p-2">Favourite snack</th>
                <th scope="col" className="border-b border-[#373b3e] p-2">Favourite emoji</th>
                <th scope="col" className="border-b border-[#373b3e] p-2">Favourite website</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a
                    className="text-[#0d6efd] underline hover:text-[#0a58ca]"
                    href="/pages/101338472.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    .html
                  </a>
                  &nbsp;
                  <a
                    className="text-[#0d6efd] underline hover:text-[#0a58ca]"
                    href="/101338472"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    .tsx
                  </a>
                </td>
                <td className="border-b border-[#dee2e6] p-2">Chris Kim</td>
                <td className="border-b border-[#dee2e6] p-2">Takoyaki</td>
                <td className="border-b border-[#dee2e6] p-2">🥹</td>
                <td className="border-b border-[#dee2e6] p-2">https://threejs.org</td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101594267.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101594267" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2">Connie Lin</td>
                <td className="border-b border-[#dee2e6] p-2">Kettle chips</td>
                <td className="border-b border-[#dee2e6] p-2">😈</td>
                <td className="border-b border-[#dee2e6] p-2">https://www.music-map.com/</td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101374878.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101374878" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101632244.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101632244" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2">Giorgia</td>
                <td className="border-b border-[#dee2e6] p-2">Cheese Puffs</td>
                <td className="border-b border-[#dee2e6] p-2">👽</td>
                <td className="border-b border-[#dee2e6] p-2">https://designkills.it</td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101601608.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101601608" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101608925.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101608925" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101620796.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101620796" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
                <td className="border-b border-[#dee2e6] p-2"></td>
              </tr>
              <tr>
                <td className="border-b border-[#dee2e6] p-2">
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/pages/101502139.html" target="_blank" rel="noopener noreferrer">.html</a>
                  &nbsp;
                  <a className="text-[#0d6efd] underline hover:text-[#0a58ca]" href="/101502139" target="_blank" rel="noopener noreferrer">.tsx</a>
                </td>
                <td className="border-b border-[#dee2e6] p-2">Mercan Firat</td>
                <td className="border-b border-[#dee2e6] p-2">Ulker Gofret</td>
                <td className="border-b border-[#dee2e6] p-2">🥰</td>
                <td className="border-b border-[#dee2e6] p-2">https://www.tumblr.com/</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
