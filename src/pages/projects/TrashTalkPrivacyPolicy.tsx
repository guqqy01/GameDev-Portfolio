import type { GamePageSidebarSection } from '../../types';


export const gamePageSections : GamePageSidebarSection ={
    label: 'Scene Explorer',
    sections: [
        {
            key: 'home',
            label: 'Privacy Policy',
            icon: '◉',
            header:(
                <>
                    <div className="hero-name">Privacy Policy for Trash Talk</div>
                    <div className="hero-title">Effective date: 14 December 2026</div>
                    <div className="hero-title">Last updated: 14 December 2026</div>
                </>),
            content: (
                <>
                </>
            ),
        },
        {
        key: 'Who we are',
        label: 'Who we are',
        icon: '◉',
        content: (
          <>
            <p>
              Trash talk is a mobile game for Android published by Dale Gush. 
              This policy explains what information is collected when you play the Game, how it is used, and the choices you have. 
              If you have any questions, contact us at guqqy.dev@gmail.com.
            </p>
          </>
        ),
      },
    ]
};