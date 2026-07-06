// api/get-assets.js
export default async function handler(req, res) {
    // Mengizinkan dashboard kita untuk membaca data ini tanpa hambatan CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    try {
        // Server Vercel yang menembak langsung ke API SITABA (Aman dari CORS)
        const responSitaba = await fetch("https://sitaba.pu.go.id/api-public/noauth/list-assets");
        
        if (!responSitaba.ok) {
            throw new Error(`SITABA merespon dengan status: ${responSitaba.status}`);
        }

        const dataSitaba = await responSitaba.json();
        
        // Kirimkan hasilnya kembali ke dashboard utama Anda
        return res.status(200).json(dataSitaba);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}