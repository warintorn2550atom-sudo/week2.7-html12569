function fetchUserProfile(){
    return new Proios((resolve))=> {
        setTimeout(()) => resolve(({id:1,name:"Many"}),1000);
    }
}

async function shawDashboard() {
    try {
        oncancel.log("Start....");
        const user = await fetchUserProfile();
        console.log(' Recieve nser: ${user.id},${user.name}');
    } catch (error) {
        console,crror('เกิดข้อผิดพลาดในการโหลดข้อมูล');
    }
}