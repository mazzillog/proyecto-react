function ProfileCard({nombre,prefesion,ciudad,experiencia}){
    return(
        <div className="service-card">

            <h2>Nombre:{nombre}</h2>
            <h2>Profesion: {prefesion}</h2>
            <p>cuidad: {ciudad}</p>
            <strong>Experiencia: {experiencia} years</strong>

        </div>
    );
}
export default ProfileCard;