import React from 'react'

export default function Instructor() {
    return (
        <>
            <div className='row m-0 p-0 mt-3 mb-4' >
                <div className='col-1' ></div>
                <div className='col-10 mt-5 rounded' style={{ "backgroundColor": "#17A2B8" }}>

                    <div className='row' >
                        <div className='col-1' ></div>
                        <div className='col-10 pt-5 pb-4'>

                            <h2 className='' style={{ "color": "white", "fontWeight": "bold" }}>Become an Instructor!</h2>
                            <div className='row' >
                                <div className='col-8' >
                                    <p className='' style={{ "color": "white" }}>Speedily say has suitable disposal add boy. On forth doubt miles of child. Exercise joy man children rejoiced. Yet uncommonly his ten who diminution astonished.</p>
                                </div>
                                <div className='col-4' style={{ display: 'flex', alignItems: "start", justifyContent: "end" }}>
                                    <button type="button" className="btn btn-sm py-2 px-3 teaching" style={{ border: "1px solid #F7C32E", color: "", fontWeight: "600", fontSize: "16px" }}>Start Teaching Today</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
                <div className='col-1' ></div>
            </div>
        </>
    )
}
