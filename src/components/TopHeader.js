'use client'
import React from 'react'
import { PiPhoneCallDuotone } from "react-icons/pi"
import { BsWhatsapp } from "react-icons/bs"
import { RiInstagramFill } from "react-icons/ri"
import { FaTelegramPlane } from "react-icons/fa"
import Link from "next/link"
import { getBranchData } from "../lib/data"

const TopHeader = () => {
  const data = getBranchData()

  return (
    <div className="w-full z-[99] fixed top-0">
      <div className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-[95%] m-auto h-10 flex items-center justify-between">
          <Link
            href={`tel:${data && data[0] ? data[0].manager_mobile : ""}`}
            className="flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
              <PiPhoneCallDuotone size={12} className="text-[#BF953F]" />
            </span>
            {data && data[0] && (
              <span className="text-xs sm:text-sm">
                {data[0].manager_mobile}
              </span>
            )}
          </Link>

          <div className="flex items-center gap-3">
            {[
              {
                href: "https://instagram.com/momtaz_language_school?igshid=YmMyMTA2M2Y=",
                Icon: RiInstagramFill,
                label: "Instagram",
              },
              {
                href: "https://t.me/05674537654",
                Icon: FaTelegramPlane,
                label: "Telegram",
              },
              {
                href: "https://wa.me/05674537654",
                Icon: BsWhatsapp,
                label: "WhatsApp",
              },
            ].map(({ href, Icon, label }, idx) => (
              <a
                key={idx}
                href={href}
                rel="noreferrer"
                target="_blank"
                aria-label={label}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-[#BF953F]"
              >
                <Icon size={13} />
              </a>
            ))}
            <span className="text-xs text-slate-500 ml-1">
              Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#D4AF37] hover:underline">Rashin Web Dev</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopHeader
