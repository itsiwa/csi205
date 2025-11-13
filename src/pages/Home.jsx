import studentImage from '../img/student.jpg';

const Home = () => {
  return (
    <div className="text-center" style={{ marginTop: '40px' }}>
      <img
        src={studentImage}
        alt="Student"
        style={{
          width: '400px',
          display: 'block',
          margin: '0 auto 20px',
        }}
      />
      <p><strong>รหัสนักศึกษา:</strong> 67109344</p>
      <p><strong>ชื่อ-สกุล:</strong> อิฐศิวะ ต่อเหล่าทรัพย์</p>
      <p><strong>ชั้นปี/สาขา/คณะ/มหาวิทยาลัย:</strong> ปี 2/วิทยาการคอม/คณะเทคโนโลยีสารสนเทศ/มหาวิทยาลัยศรีปทุม</p>
      <p>ชอบกินช็อกโกแลตมากๆๆๆๆๆ</p>
    </div>
  );
};

export default Home;
