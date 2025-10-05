import './infoChip.scss';

const InfoChip = ({ title, value }) => {
    return (
        <div className="infoChip">
            {`${title}:`}
            <span className="infoChipText">{value}</span>
        </div>
    );
};

export default InfoChip;
