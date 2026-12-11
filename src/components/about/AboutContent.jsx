function AboutContent({ isBlack }) {
    return (
        <div className="col-lg-8 position-relative">
            <h2 className={`my-3 fs-3 d-lg-none ${isBlack ? 'text-light' : 'text-dark'}`}>
                Who <span className="h2-span">I Am</span>
            </h2>

            <p className={`about-subhead mb-5 position-relative ${isBlack ? 'text-light opacity-75' : 'text-dark'}`} style={{ zIndex: 1 }}>
               <span className="fw-medium">Your Degree or Background</span> placeholder text introducing your location, role, and core specialization. 
               Replace this section with a brief summary of how you build projects, solve problems, and deliver clean, reliable results. 
               Highlight your main strengths and what drives your work across your chosen field.
            </p>

            <blockquote className={`blockquote my-4 ps-3 border-start border-4 position-relative ${isBlack ? 'border-info text-light' : 'border-dark text-dark'}`} style={{ zIndex: 1 }}>
                <p className="fst-italic mb-0 quote">
                    &ldquo;Your personal tagline or guiding quote goes here&rdquo;
                </p>
            </blockquote>

            <div 
                className={`position-absolute end-0 bottom-0 d-grid ${isBlack ? 'opacity-50' : 'opacity-25'}`} 
                style={{
                    gridTemplateColumns: 'repeat(9, 4px)',
                    gap: '8px',
                    pointerEvents: 'none',
                    zIndex: 0,
                    transform: 'translate(10px, 10px)'
                }}
            >
                {Array.from({ length: 81 }).map((_, i) => (
                    <div 
                        key={i} 
                        className={`rounded-circle ${isBlack ? 'bg-light' : 'bg-dark'}`} 
                        style={{ width: '4px', height: '4px' }}
                    ></div>
                ))}
            </div>
        </div>
    );
}

export default AboutContent;