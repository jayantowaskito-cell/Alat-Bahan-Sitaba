// api/get-assets.js
export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    try {
        // Menggunakan alamat endpoint publik SITABA yang aktif
        const responSitaba = await fetch("https://sitaba.pu.go.id/api-public/noauth/get-assets");
        
        if (!responSitaba.ok) {
            throw new Error(`SITABA merespon dengan status: ${responSitaba.status}`);
        }

        const dataSitaba = await responSitaba.json();
        return res.status(200).json(dataSitaba);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}