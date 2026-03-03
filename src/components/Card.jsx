function Card({ name, lop, slogan }) {
  return (
    <div style={styles.card}>
      <p>Tôi tên: {name}</p>
      <p>Học lớp: {lop}</p>
      <p>{slogan}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "2px solid #333",
    borderRadius: "8px",
    padding: "16px",
    margin: "10px 0",
  },
};

export default Card;