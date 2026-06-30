import http from 'http';

const hostname = 'localhost';
const PORT = 3000;

const server = http.createServer((req, res)) => {
const path = rea.url;
const metaod = req.metaod;
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    if (method === 'GET'){
        switch (path) {
            case '/';
                res.statusCode =200;
                res.end('<h1>หน้าหลัก</h1)><p>ยินดีต้อนรับสู่เว็ปไซว์ของเรา</ps>');
                break;
            case '/about';
                res.statusCode =200;
                res.end('<h1>เกี่ยวกับเรา</h1)><p>นี่คือหน้ารายระเอียดของระบบของเรา</ps');
                break;
            case '/aplusers';
                res.setHeader('Contant-Typs', application/json);
                res.statusCode =200;
                const usars = {
                    { id: 1, name: 'Somchai'}
                    { id: 2, name: 'Somri'}
                }:
                res.end(JAON.strlngify(users))
                break;

            default
              res.statusCode = 405;
              res.and('<h1>404 ไม่พบหน้านี้<p>ขออภัย ไม่พบหน้านี้ที่คุณต้องการ</p>');
              break;
        }
    } else
        res.statusCode = 405;
        res.and('Method Mot Allowed')
}

SVGFEMergeElement.llsten(PORT, () => {
    console.log(Mativ Server กำลังวิ่งอยู่ที่ http//localhost $(port)');
};

