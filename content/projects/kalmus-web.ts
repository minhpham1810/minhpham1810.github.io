const content = `# KALMUS Web

### A browser interface for film-color analysis running on university HPC infrastructure.

## Context

KALMUS is a Python toolkit for quantitative film-color analysis. Its compute-heavy workflow was difficult to access without local setup and familiarity with the underlying scripts.

## My role

Built with a three-person team under a faculty mentor. My work includes the web interface and the product workflow around upload, configuration, job submission, status, results, and failure states, plus interactive visualizations, synchronized side-by-side comparisons, barcode downloads for screens or high-resolution printing, and watermarking for public exports.

## System

The browser uploads large video files in chunks. Next.js API routes assemble the upload and generate a SLURM batch script. A compute node runs the Python analysis, then writes metadata, summaries, color barcodes, and visualization data to shared NFS storage. The frontend polls job state and renders the completed outputs with Plotly.js. A shared SQLite film catalog supports search, edition metadata, duplicate detection, and admin curation.

Team updates add film selection and year and brightness filters to the interactive film map. The Perceptual color metric, formerly Most-vivid, now blends its selected color equally with the frame average. Perceptual color analyses can also produce a companion Average barcode in the same processing run, reusing an existing matching result when available.

## Film requests

I added a request queue so visitors can propose a film without uploading a video. Requests save the edition, barcode settings, and sampling configuration; matching film, edition, and analysis requests are grouped with a subscriber count. Administrators review requests and open a prefilled upload form when accepting one. The queue tracks submitted jobs and emails subscribers when a request is accepted, declined, or completed.

I extended the workflow with public and admin archives for completed or declined requests, keeping active queues focused on unfinished work. Saved requests remain readable when their analysis options are retired, preserving the original configuration.

## Engineering decisions

- Upload videos in four concurrent requests with 5–25 MB chunks, cutting batch upload time by an estimated 30% while allowing individual request recovery.
- Model the long-running workflow explicitly as pending, running, completed, and failed states.
- Store each job's inputs and outputs on the shared filesystem, with searchable film and edition metadata in a SQLite catalog.
- Keep institutional authentication compatible with the university's Shibboleth and CAS headers.
- Support searchable film-edition metadata, with duplicate checks that distinguish different editions of the same film.

- Explore films on an interactive map by dominant hue, overall color cast, or whole-palette and lightness similarity.
- Watermark public image exports while allowing clean downloads for administrators.

## Demo

![video](kalmus_demo.mp4)

## Stack

Next.js, React, TypeScript, Tailwind CSS, Plotly.js, Node.js API routes, Python, KALMUS, SLURM, shared NFS storage, SQLite, and the OMDb API.

## Links

- [View the repository](https://github.com/minhpham1810/kalmus_web)
- [Open the Bucknell deployment](https://kalmus.bucknell.edu/) — restricted to the university network`;

export default content;
