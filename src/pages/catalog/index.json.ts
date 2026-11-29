// Machine-readable content catalogue read by The Forge Studio.
// Generated from the same data as the website pages, so they never disagree.
import vocals from '../../content/vocals.json';
import sounds from '../../content/sounds.json';

export function GET() {
  const body = {
    schema: 1,
    generated: new Date().toISOString(),
    vocals: vocals.map(({ id, name, inspiration, genres, status, version, minAppVersion, download }) =>
      ({ id, name, inspiration, genres, status, version, minAppVersion, download })),
    sounds: sounds.map(({ id, name, type, status }) => ({ id, name, type, status, version: null, download: null })),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
}
