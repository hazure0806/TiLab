import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // 静的書き出しでは画像最適化サーバーが無いため、元画像をそのまま配信する
  images: { unoptimized: true },
  // /company/ → company/index.html として出力し、どの静的ホスティングでも同じ URL で開けるようにする
  trailingSlash: true,
  // ホーム直下の package-lock.json を誤ってワークスペースルートと判定させない
  turbopack: { root: __dirname },
};

export default nextConfig;
