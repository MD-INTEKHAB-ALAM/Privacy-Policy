import React from 'react'
import { privacyPolicySections } from '../utils/PrivacyPolicyData'

function PrivacyPolicy() {
  return (

    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 rounded-2xl">
        <h1 className="text-5xl font-extrabold text-gray-700 mb-8">Privacy and Policy</h1>
      <div className="max-w-5xl mx-auto space-y-12">
        {privacyPolicySections.map((item, i) => (
          <section
            key={i}
            className="bg-white p-8 rounded-2xl shadow-md border border-gray-200 space-y-6"
          >
            <h2 className="text-4xl font-extrabold text-gray-900">{item.title}</h2>

            {item.content && (
              <ul className="list-disc pl-6 space-y-3 text-lg text-gray-700 text-start">
                {item.content.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            )}

            <p className="text-lg text-gray-800 leading-relaxed">{item.desc}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

export default PrivacyPolicy
