import type { APIRoute } from "astro";
import { getAllPosts } from "../lib/sanity";

const MAX_POSTS_LISTED = 50; // Keep the file concise as the blog grows

export const GET: APIRoute = async () => {
  const allPosts = await getAllPosts();
  const posts = allPosts.slice(0, MAX_POSTS_LISTED);

  const postLines = posts
    .map((post: any) => {
      const desc = post.excerpt ? `: ${post.excerpt}` : "";
      return `- [${post.title}](https://laptopsspecial.com/${post.slug}/)${desc}`;
    })
    .join("\n");

  const morePostsNote =
    allPosts.length > MAX_POSTS_LISTED
      ? `\n\n(${allPosts.length - MAX_POSTS_LISTED} more posts available — see the full [blog index](https://laptopsspecial.com/blog/) or [sitemap](https://laptopsspecial.com/sitemap.xml).)`
      : "";

  const content = `# Laptops Special

> Free browser-based PC and laptop hardware diagnostic tools for testing keyboards, mice, monitors, screens, webcams, microphones, speakers, image metadata, and laptop batteries — no downloads, no signup required. Built by Manoj Mharana.

## Tools

- [Keyboard Tester](https://laptopsspecial.com/tools/keyboard-latency-tester/): Full 104-key keyboard tester that measures key response, NKRO rollover, and key chattering live in the browser.
- [Mouse Rate Test](https://laptopsspecial.com/tools/mouse-rate-test/): Measures browser-observed mouse polling behavior (up to 8000Hz), click latency, double-click faults, jitter, and movement speed.
- [Monitor Refresh Rate Test](https://laptopsspecial.com/tools/monitor-refresh-rate-test/): Measures actual monitor refresh rate, dropped frames, and frame consistency with a stability grade, motion clarity test, and VRR simulator.
- [Screen Test](https://laptopsspecial.com/tools/screen-test/): Fullscreen dead/stuck pixel, backlight bleed, color uniformity, and text sharpness checker.
- [Webcam, Mic & Speaker Test](https://laptopsspecial.com/tools/webcam-mic-speaker-test/): Live camera FPS, microphone waveform & 5s loopback playback, and left/right speaker channel test.
- [Image Metadata Cleaner](https://laptopsspecial.com/tools/image-metadata-cleaner/): Inspect and strip EXIF, GPS, and C2PA metadata from images locally in the browser.
- [Battery Health Checker](https://laptopsspecial.com/tools/battery-health-checker/): Live browser Battery Status API checker for charge %, AC detection, and drain rate.
- [Windows Battery Report Analyzer](https://laptopsspecial.com/tools/windows-battery-report-analyzer/): Client-side parser for Windows powercfg /batteryreport HTML files showing exact wear %, mWh capacity, and cycle count.
- [Internet Speed Test](https://laptopsspecial.com/tools/internet-speed-test/): Measures download/upload Mbps, ping, jitter, packet loss, and connection stability with CSV export.
- [CPU Benchmark Tester](https://laptopsspecial.com/tools/cpu-benchmark-tester/): Benchmarks single-core and multi-core CPU speed and stability via Web Workers.
- [GPU & WebGL Benchmark](https://laptopsspecial.com/tools/gpu-benchmark-webgl-test/): Tests WebGL2 support, GPU renderer info, 3D FPS, and 1% low stability.
- [RAM Performance Tester](https://laptopsspecial.com/tools/ram-performance-test/): Benchmarks memory allocation, sequential read/write GB/s, and browser heap limits.
- [SSD & Storage Speed Tester](https://laptopsspecial.com/tools/ssd-storage-speed-test/): Measures sequential write/read MB/s and random 4KB I/O via OPFS.
- [PC System Information Checker](https://laptopsspecial.com/tools/pc-system-info-checker/): One-click CPU, RAM, GPU, OS, and screen specs report with PDF/JSON export.
- [Full PC Diagnostic Report](https://laptopsspecial.com/full-diagnostic-report/): Combined hardware health score and PDF report across all browser tests.
- [All Tools Hub](https://laptopsspecial.com/): Overview page linking to all 14 diagnostic tools with FAQs on browser-based hardware testing.

## Measurement Limitations

- Mouse polling-rate results represent browser-observed input events and may
  differ from the device's hardware/USB report rate.
- Browser scheduling, event coalescing, operating-system behavior, and CPU load
  can affect timing measurements.
- Keyboard key-press duration should not be interpreted as hardware scan rate.
- These browser tests cannot independently measure end-to-end hardware-to-display
  latency.

## Guides

- [Keyboard Latency Guide](https://laptopsspecial.com/keyboard-latency-guide/): Explains scan rate, polling rate, and system latency, and how each affects gaming performance.
- [Backlight Bleed & Dead Pixel Guide](https://laptopsspecial.com/how-to-check-backlight-bleed/): Step-by-step method to inspect any laptop or monitor for backlight bleed and dead/stuck pixels.
- [Webcam, Mic & Speaker Test Guide](https://laptopsspecial.com/webcam-mic-speaker-test-guide/): Explains webcam FPS, microphone noise floor, clipping, and stereo channel checks.
- [How Accurate Are These Tests?](https://laptopsspecial.com/how-accurate-are-these-tests/): Full browser testing methodology, Web APIs used, and hardware measurement limitations.

## Blog

- [Blog Index](https://laptopsspecial.com/blog/): Full list of all published articles.
${postLines || "- No blog posts published yet."}${morePostsNote}

## Optional

- [About Us](https://laptopsspecial.com/about/): Information about Laptops Special.
- [Contact](https://laptopsspecial.com/contact/): How to get in touch.
- [Privacy Policy](https://laptopsspecial.com/privacy/)
- [Terms of Service](https://laptopsspecial.com/terms/)
- [Disclaimer](https://laptopsspecial.com/disclaimer/)
- [DMCA](https://laptopsspecial.com/dmca/)
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
